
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

const buyerProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    buyerType: {
      type: String,
      required: true,
      enum: [
        "individual",
        "retailer",
        "wholesaler",
        "restaurant",
        "hotel",
        "business",
        "processor",
        "other",
      ],
    },

    businessName: {
      type: String,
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

    deliveryAddress: {
      type: String,
      trim: true,
    },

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

buyerProfileSchema.index({ location: "2dsphere" });

const BuyerProfile = mongoose.model("BuyerProfile",buyerProfileSchema );

export default BuyerProfile;
