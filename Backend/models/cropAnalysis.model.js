
import mongoose from "mongoose";

const cropAnalysisSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    image: {
      url: {
        type: String,
        required: true,
      },
      publicId: {
        type: String,
        required: true,
      },
    },

    result: {
      cropName: { type: String, required: true },
      estimatedGrade: {
        type: String,
        enum: ["A", "B", "C", "Unknown"],
        required: true,
      },
      visibleObservations: [String],
      visibleDefects: [String],
      confidence: {
        type: Number,
        min: 0,
        max: 1,
        required: true,
      },
      recommendation: { type: String, required: true },
    },
  },
  { timestamps: true }
);

const CropAnalysis = mongoose.model("CropAnalysis",cropAnalysisSchema);

export default CropAnalysis;
