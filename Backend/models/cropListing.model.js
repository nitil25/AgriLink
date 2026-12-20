import mongoose from "mongoose";

const cropListingSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    cropName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    category: {
      type: String,
      required: true,
      enum: ["vegetables", "fruits", "grains", "pulses", "spices", "other"],
    },

    variety: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },

    images: [
      {
        url: {
          type: String,
          required: true,
        },

        publicId: {
          type: String,
          required: true,
        },
      },
    ],

    quantityAvailable: {
      type: Number,
      required: true,
      min: 0,
    },

    unit: {
      type: String,
      required: true,
      enum: ["kg", "quintal", "ton", "crate", "dozen"],
    },

    pricePerUnit: {
      type: Number,
      required: true,
      min: 0.01,
    },

    currency: {
      type: String,
      default: "INR",
      immutable: true,
    },

    harvestDate: {
      type: Date,
    },

    status: {
      type: String,
      enum: ["active", "sold_out", "inactive"],
      default: "active",
    },

    aiAnalysis: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CropAnalysis",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Marketplace filtering
cropListingSchema.index({
  status: 1,
  category: 1,
  createdAt: -1,
});

// Text search
cropListingSchema.index({
  cropName: "text",
  variety: "text",
  description: "text",
});

const CropListing = mongoose.model("CropListing", cropListingSchema);

export default CropListing;
