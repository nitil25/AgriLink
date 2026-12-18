
import mongoose from "mongoose";

const pointSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point",
    },

    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: (value) =>
          value.length === 2 &&
          value[0] >= -180 &&
          value[0] <= 180 &&
          value[1] >= -90 &&
          value[1] <= 90,
        message: "Coordinates must be [longitude, latitude]",
      },
    },
  },
  { _id: false }
);

const farmerProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    farmName: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: pointSchema,
      default: undefined,
    },

    farmSize: {
      type: Number,
      min: 0,
    },

    farmingType: {
      type: String,
      enum: [
        "organic",
        "conventional",
        "natural",
        "mixed",
        "other",
      ],
    },

    cropsGrown: [
      {
        type: String,
        trim: true,
      },
    ],

    about: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
  },
  {
    timestamps: true,
  }
);

farmerProfileSchema.index({ location: "2dsphere" });

const FarmerProfile = mongoose.model("FarmerProfile",farmerProfileSchema);

export default FarmerProfile;
