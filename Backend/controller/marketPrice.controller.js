
import mongoose from "mongoose";

import CropListing from "../models/cropListing.model.js";

import {
  getMarketPrices,
  normalizeMarketPrice,
  compareListingWithMarket,
} from "../services/marketPrice.service.js";

// GET /api/market-prices
export const fetchMarketPrices = async (req, res) => {
  try {
    const {
      state,
      district,
      commodity,
      limit = 20,
      offset = 0,
    } = req.query;

    if (!state && !district && !commodity) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one search filter.",
      });
    }

    const parsedLimit = Number(limit);
    const parsedOffset = Number(offset);

    if (
      !Number.isInteger(parsedLimit) ||
      parsedLimit < 1 ||
      parsedLimit > 100 ||
      !Number.isInteger(parsedOffset) ||
      parsedOffset < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid limit or offset.",
      });
    }

    const result = await getMarketPrices({
      state,
      district,
      commodity,
      limit: parsedLimit,
      offset: parsedOffset,
    });

    const normalizedRecords = result.records.map(
      normalizeMarketPrice
    );

    return res.status(200).json({
      success: true,
      message: "Market prices fetched successfully",

      data: {
        providerTotal: result.providerTotal,
        total: normalizedRecords.length,
        count: normalizedRecords.length,
        records: normalizedRecords,
      },
    });
  } catch (error) {
    console.error("Fetch market prices:", error.message);

    return res.status(502).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/market-prices/compare/:listingId
export const compareCropListingWithMarket = async (
  req,
  res
) => {
  try {
    const { listingId } = req.params;
    const { state, district } = req.query;

    if (!mongoose.Types.ObjectId.isValid(listingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid crop listing ID.",
      });
    }

    if (!state) {
      return res.status(400).json({
        success: false,
        message: "State is required for market comparison.",
      });
    }

    // Find the farmer's listing.
    const listing = await CropListing.findOne({
      _id: listingId,
      farmer: req.userId,
      status: "active",
    });

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Active crop listing not found.",
      });
    }

    // Use the listing's crop name as the commodity.
    const marketResult = await getMarketPrices({
      state,
      district,
      commodity: listing.cropName,
      limit: 100,
      offset: 0,
    });

    if (!marketResult.records.length) {
      return res.status(404).json({
        success: false,
        message:
          "No matching mandi prices were found for this crop and location.",
      });
    }

    const comparisons = marketResult.records.map((record) => {
      const normalized = normalizeMarketPrice(record);

      const comparison = compareListingWithMarket(
        listing,
        record
      );

      return {
        market: normalized,
        comparison,
      };
    });

    return res.status(200).json({
      success: true,
      message: "Crop listing compared with mandi prices successfully",

      data: {
        listing: {
          id: listing._id,
          cropName: listing.cropName,
          pricePerUnit: listing.pricePerUnit,
          unit: listing.unit,
        },

        location: {
          state,
          district: district || null,
        },

        comparisons,
      },
    });
  } catch (error) {
    console.error(
      "Crop market comparison:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to compare crop listing with market prices.",
    });
  }
};
