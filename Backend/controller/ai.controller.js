import User from "../models/user.model.js"
import { analyzeCropImage } from "../services/gemini.service.js";
import { uploadImages, deleteImages } from "../services/cloudinary.service.js";
import CropAnalysis from "../models/cropAnalysis.model.js";
import mongoose from "mongoose";

export const analyzeCrop = async (req, res) => {
  let uploadedImages = [];

  try {

    const user = await User.findOne({ _id: req.userId }).select("-password");

    if (user.role !== "farmer") {
      return res.status(400).json({
        message: "only farmer can access these",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a crop image",
      });
    }

    // 1. Analyze the image using Gemini
    const result = await analyzeCropImage(req.file);

    // 2. Upload the same image to Cloudinary
    uploadedImages = await uploadImages([req.file]);

    // 3. Save analysis in MongoDB
    const analysis = await CropAnalysis.create({
      farmer: req.userId,
      image: uploadedImages[0],
      result,
      status: "pending_review",
    });

    return res.status(201).json({
      success: true,
      message: "Crop analysis completed and saved",
      data: {
        analysisId: analysis._id,
        image: analysis.image.url,
        result: analysis.result,
        status: analysis.status,
      },
    });
  } catch (error) {
    if (uploadedImages.length > 0) {
      await deleteImages(uploadedImages);
    }

    console.error("Crop analysis error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to complete crop analysis",
    });
  }
};

// Get all the analyses belonging to the logged-in farmer 
export const getMyAnalyses = async(req, res) => {
  try {
    const user = await User.findOne({ _id: req.userId }).select("-password");

    if (user.role !== "farmer") {
      return res.status(400).json({
        message: "only farmer can access these",
      });
    }

    const analyses = await CropAnalysis.find({farmer:req.userId}).sort({createdAt:-1})

    return res.status(200).json({
      count : analyses.length,
      data : analyses
    })

  } catch (error) {
    console.log(`Get all the analysis error : ${error.message}`)
    return res.status(500).json({
      message:"Unable to fetch crop analyses"
    })
  }
}

// get a single analyses
export const getAnalysisById = async (req, res) => {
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
        message: "Invalid analysis ID",
      });
    }

    const analysis = await CropAnalysis.findOne({
      _id: id,
      farmer: req.userId,
    });

    if (!analysis) {
      return res.status(404).json({
        message: "Analysis not found",
      });
    }

    return res.status(200).json({
      data: analysis,
    });
  } catch (error) {
    console.log(`Get single crop analysis error : ${error.message}`)
    return res.status(500).json({
      message: "Unable to fetch analysis",
    });
  }
};

// Mark analysis as reviewed
export const reviewAnalysis = async (req, res) => {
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
      });
    }

    const analysis = await CropAnalysis.findOne({
      _id: id,
      farmer: req.userId,
    });

    if (!analysis) {
      return res.status(404).json({
        message: "Analysis not found",
      });
    }

    if (analysis.status === "used") {
      return res.status(400).json({
        message: "This analysis has already been used",
      });
    }

    analysis.status = "reviewed";
    await analysis.save();

    return res.status(200).json({
      message: "Analysis reviewed successfully",
      data: analysis,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to review analysis",
    });
  }
};