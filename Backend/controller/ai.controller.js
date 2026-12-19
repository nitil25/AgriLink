import User from "../models/user.model.js";
import { analyzeCropImage } from "../services/gemini.service.js";

export const analyzeCrop = async (req, res) => {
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

    const result = await analyzeCropImage(req.file);
    return res.status(200).json({
      message: "Crop image analyzed successfully",
      data: result,
    });
  } catch (error) {
    console.log(`Crop analysis controller : ${error.message}`);
    return res.status(500).json({
      message: "Crop analysis failed",
    });
  }
};
