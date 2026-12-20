import FarmerProfile from "../models/farmerProfile.model.js";
import {
  uploadImages,
  deleteImages,
} from "../services/cloudinary.service.js";
import CropListing from "../models/cropListing.model.js";
import mongoose from "mongoose";
import User from "../models/user.model.js";
import { analyzeCropImage } from "../services/gemini.service.js";
import CropAnalysis from "../models/cropAnalysis.model.js";

const allowedFields = [
  "cropName",
  "category",
  "variety",
  "description",
  "quantityAvailable",
  "unit",
  "pricePerUnit",
  "harvestDate",
];

const getListingData = (body) => {
  const data = {};
  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }

  if (data.quantityAvailable !== undefined) {
    data.quantityAvailable = Number(data.quantityAvailable);
  }

  if (data.pricePerUnit !== undefined) {
    data.pricePerUnit = Number(data.pricePerUnit);
  }
  return data;
};

// create crop listing
export const createCropListing = async (req, res) => {
  let uploadedImages = [];
  let analysisDocument = null;

  try {
    // 1. Verify farmer
    const user = await User.findById(req.userId).select("-password");

    if (!user || user.role !== "farmer") {
      return res.status(403).json({
        success: false,
        message: "Only farmers can access this resource",
      });
    }

    // 2. Verify farmer profile
    const farmerProfile = await FarmerProfile.findOne({
      user: req.userId,
    });

    if (!farmerProfile) {
      return res.status(400).json({
        success: false,
        message: "Complete your farmer profile first",
      });
    }

    // 3. Get listing data
    const listingData = getListingData(req.body);

    if (
      !listingData.cropName ||
      !listingData.category ||
      listingData.quantityAvailable === undefined ||
      listingData.pricePerUnit === undefined ||
      !listingData.unit
    ) {
      return res.status(400).json({
        success: false,
        message: "Crop name, category, quantity, unit and price are required",
      });
    }

    if (
      !Number.isFinite(listingData.quantityAvailable) ||
      listingData.quantityAvailable <= 0 ||
      !Number.isFinite(listingData.pricePerUnit) ||
      listingData.pricePerUnit <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Quantity and price must be positive numbers",
      });
    }

    // 4. Validate images
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one crop image is required",
      });
    }

    // 5. Upload images to Cloudinary
    uploadedImages = await uploadImages(req.files);

    // 6. Analyse the first original uploaded image using Gemini
    const aiResult = await analyzeCropImage(req.files[0]);

    // 7. Save AI analysis in CropAnalysis collection
    analysisDocument = await CropAnalysis.create({
      farmer: req.userId,

      image: {
        url: uploadedImages[0].url,
        publicId: uploadedImages[0].publicId,
      },

      result: {
        cropName: aiResult.cropName,
        estimatedGrade: aiResult.estimatedGrade,
        visibleObservations: aiResult.visibleObservations,
        visibleDefects: aiResult.visibleDefects,
        confidence: aiResult.confidence,
        recommendation: aiResult.recommendation,
      },
    });

    // 8. Create crop listing
    const listing = await CropListing.create({
      ...listingData,

      farmer: req.userId,

      images: uploadedImages,

      aiAnalysis: analysisDocument._id,

      status: "active",
    });

    // 9. Send response
    return res.status(201).json({
      success: true,
      message: "Crop listing created successfully",

      listing,

      aiAnalysis: analysisDocument.result,
    });

  } catch (error) {

    // Rollback AI analysis if listing creation fails
    if (analysisDocument?._id) {
      await CropAnalysis.findByIdAndDelete(
        analysisDocument._id
      ).catch((err) => {
        console.error("Analysis cleanup error:", err.message);
      });
    }

    // Remove uploaded Cloudinary images
    if (uploadedImages.length > 0) {
      await deleteImages(uploadedImages).catch((err) => {
        console.error("Image cleanup error:", err.message);
      });
    }

    console.error("Create crop listing error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create crop listing",
    });
  }
};

// get all marketplace listing
export const getAllCropLisitngs = async (req, res) => {
  try {

    const {
      search,
      category,
      minPrice,
      maxPrice,
      page = 1,
      limit = 12,
      sort = "newest",
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(50, Math.max(1, Number(limit) || 12));

    const filter = {
      status: "active",
      quantityAvailable: { $gt: 0 },
    };

    if (category) {
      filter.category = category;
    }

    if (search && search.trim()) {
      filter.$text = {
        $search: search.trim(),
      };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.pricePerUnit = {};

      if (minPrice !== undefined) {
        filter.pricePerUnit.$gte = Number(minPrice);
      }

      if (maxPrice !== undefined) {
        filter.pricePerUnit.$lte = Number(maxPrice);
      }

      if (
        Object.values(filter.pricePerUnit).some(
          (value) => !Number.isFinite(value) || value < 0,
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid price filter",
        });
      }
    }

    let sortOption = { createdAt: -1 };

    if (sort === "price_low") {
      sortOption = { pricePerUnit: 1 };
    } else if (sort === "price_high") {
      sortOption = { pricePerUnit: -1 };
    }

    const totalListings = await CropListing.countDocuments(filter);

    const listings = await CropListing.find(filter)
      .populate("farmer", "name email phone")
      .sort(sortOption)
      .skip((currentPage - 1) * pageLimit)
      .limit(pageLimit);

    return res.status(200).json({
      success: true,
      totalListings,
      currentPage,
      totalPages: Math.ceil(totalListings / pageLimit),
      listings,
    });
  } catch (error) {
    console.log(`Get all crop listing error : ${error.message}`);
    return res.status(500).json({
      message: "Failed to get all the marketplace listings",
    });
  }
};

// getting farmer crop listing
export const getMyCropListings = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.userId }).select("-password");

    if (user.role !== "farmer") {
      return res.status(400).json({
        message: "only farmer can access these",
      });
    }

    const listings = await CropListing.find({ farmer: req.userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      totalListings: listings.length,
      listings,
    });
  } catch (error) {
    console.log(`Get my own crop listing error : ${error.message}`);
    return res.status(500).json({
      message: "Failed to get the own crop listings",
    });
  }
};

// Get individual crop details
export const getCropListById = async (req, res) => {
  try {
    
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid crop listing ID",
      });
    }

    const listing = await CropListing.findById(id).populate(
      "farmer",
      "name email phone",
    );

    if (!listing) {
      return res.status(404).json({
        message: "Crop listing not found",
      });
    }

    const isOwner = listing.farmer._id.toString() === req.userId.toString();

    if (listing.status !== "active" && !isOwner) {
      return res.status(404).json({
        message: "Crop listing not available",
      });
    }

    return res.status(200).json({
      listing,
    });
  } catch (error) {
    console.log(`Get individual crop error : ${error.message}`);
    return res.status(500).json({
      message: "Failed to get the crop list",
    });
  }
};

// update the crop listing
export const updateCropListing = async (req, res) => {
  let uploadedImages = [];
  try {
    const user = await User.findOne({ _id: req.userId }).select("-password");

    if (user.role !== "farmer") {
      return res.status(400).json({
        message: "only farmer can access these",
      });
    }

    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid crop listing ID",
      });
    }

    const listing = await CropListing.findOne({ _id: id, farmer: req.userId });

    if (!listing) {
      return res.status(404).json({
        message: "Crop listing not found",
      });
    }

    const listingData = getListingData(req.body);

    if (
      Object.keys(listingData).length === 0 &&
      (!req.files || req.files.length === 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "No updates provided",
      });
    }

    const newQuantity =
      listingData.quantityAvailable ?? listing.quantityAvailable;

    const newPrice = listingData.pricePerUnit ?? listing.pricePerUnit;

    if (
      !Number.isFinite(newQuantity) ||
      newQuantity < 0 ||
      !Number.isFinite(newPrice) ||
      newPrice <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid quantity or price",
      });
    }

    if (listingData.cropName !== undefined && !listingData.cropName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Crop name cannot be empty",
      });
    }

    if (req.files && req.files.length > 0) {
      uploadedImages = await uploadImages(req.files);
    }

    const oldImages = listing.images.map((image) => ({
      publicId: image.publicId,
    }));

    Object.assign(listing, listingData);

    if (uploadedImages.length > 0) {
      listing.images = uploadedImages;
    }

    if (listing.quantityAvailable === 0 && listing.status === "active") {
      listing.status = "sold_out";
    }

    if (listing.quantityAvailable > 0 && listing.status === "sold_out") {
      listing.status = "active";
    }

    await listing.save();

    if (uploadedImages.length > 0) {
      await deleteImages(oldImages);
    }

    return res.status(200).json({
      success: true,
      message: "Crop listing updated successfully",
      listing,
    });
  } catch (error) {
    await deleteImages(uploadedImages);
    console.log(`Update crop listing error : ${error.message}`);
    return res.status(500).json({
      message: "Failed to update the crop list",
    });
  }
};

// Deactivate crop listing
export const deleteCropListing = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.userId }).select("-password");

    if (user.role !== "farmer") {
      return res.status(400).json({
        message: "only farmer can access these",
      });
    }

    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid crop listing ID",
      });
    }

    const listing = await CropListing.findOneAndUpdate(
      {
        _id: id,
        farmer: req.userId,
      },
      {
        $set: {
          status: "inactive",
        },
      },
      {
        new: true,
      },
    );

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Crop listing not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Crop listing deactivated successfully",
      listing,
    });
  } catch (error) {
    console.error("Deactivate crop listing error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to deactivate crop listing",
    });
  }
};
