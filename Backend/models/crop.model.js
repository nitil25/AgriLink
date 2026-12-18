import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    farmerProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FarmerProfile",
      required: true,
    },
    listingType: {
      type: String,
      enum: ["fresh_produce", "crop_waste"],
      default: "fresh_produce",
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    variety: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: ["vegetables", "fruits", "grains", "pulses", "spices", "waste_biomass"],
      required: true,
    },
    quantityKg: {
      type: Number,
      required: true,
      min: 1,
    },
    minOrderKg: {
      type: Number,
      default: 50,
    },
    pricePerKg: {
      type: Number,
      required: true,
      min: 0.5,
    },
    harvestDate: {
      type: Date,
    },
    moisturePercent: {
      type: Number,
      min: 0,
      max: 100,
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    aiGrade: {
      grade: {
        type: String,
        enum: ["A+", "A", "B+", "B", "C", "Pending"],
        default: "Pending",
      },
      freshnessScore: {
        type: Number,
        min: 0,
        max: 100,
      },
      remarks: {
        type: String,
        trim: true,
      },
    },
    district: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "paused", "sold_out"],
      default: "active",
    },
  },
  { timestamps: true }
);

cropSchema.index({ name: "text", variety: "text", district: "text" });

const Crop =  mongoose.model("Crop", cropSchema);
export default Crop