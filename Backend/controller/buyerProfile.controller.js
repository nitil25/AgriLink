import User from "../models/user.model.js"
import BuyerProfile from "../models/buyerProfile.model.js"

const allowedFields = ["buyerType", "businessman", "address", "location", "deliveryAddress", "about"]

const validBuyerTypes = ["individual", "reatiler", "wholesaler", "restaurant","business" , "hotel" ,"processor", "other"]

const isValidLocation = (location) => {
    if(!location || location.type !== "Point"){
        return false
    }
    const coordinates = location.coordinates;
    
      return (
        Array.isArray(coordinates) &&
        coordinates.length === 2 &&
        Number.isFinite(coordinates[0]) &&
        Number.isFinite(coordinates[1]) &&
        coordinates[0] >= -180 &&
        coordinates[0] <= 180 &&
        coordinates[1] >= -90 &&
        coordinates[1] <= 90
    );
}

const getProfileData = (body) => {
  const data = {};

  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }

  return data;
};

// create buyer profile
export const createBuyerProfile = async(req, res) => {
    try {
        const user = await User.findOne({_id:req.userId}).select("-password")
        if(user.role !== "buyer"){
            return res.status(404).json({
                message:"Only buyer can access these"
            })
        }
        const existingBuyer = await BuyerProfile.findOne({user:req.userId})

        if(existingBuyer){
            return res.status(409).json({
                message:"Buyer profile alreday exits"
            })
        }

        const profileData = getProfileData(req.body)
        if(!profileData.buyerType || !profileData.address){
            return res.status(400).json({
                message:"BUyer type and address are required"
            })
        }

        if(profileData.location && !isValidLocation(profileData.location)){
            return res.status(400).json({
                message:"Invalid locatoin coordinates"
            })
        }

        const profile = await BuyerProfile.create({
            ...profileData, user:req.userId
        })

        return res.status(201).json({
            message:"Buyer profile created successfully",
            profile
        })
    } catch (error) {
        console.log(`create buyer profile error : ${error.message}`)
        return res.status(500).json({
            message:"Failed to create the buyer profile"
        })
    }
}

// GET BUYER PROFILE
export const getBuyerProfile = async (req, res) => {
  try {

    const user = await User.findOne({_id:req.userId}).select("-password")
    if(!user.role === "buyer"){
        return res.status(404).json({
            message:"Only buyer can access these"
        })
    }

    const profile = await BuyerProfile.findOne({
      user: req.userId,
    }).populate("user", "name email phone role");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Buyer profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      profile,
    });

  } catch (error) {
    console.error("Get buyer profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch buyer profile",
    });
  }
};


//  UPDATE BUYER PROFILE
export const updateBuyerProfile = async (req, res) => {
  try {

    const user = await User.findOne({_id:req.userId}).select("-password")
    if(user.role !== "buyer"){
        return res.status(404).json({
                message:"Only buyer can access these"
        })
    }

    const profileData = getProfileData(req.body);

    if (Object.keys(profileData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    if (
      profileData.buyerType &&
      !validBuyerTypes.includes(profileData.buyerType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid buyer type",
      });
    }

    if (
      profileData.location &&
      !isValidLocation(profileData.location)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid location coordinates",
      });
    }

    const profile = await BuyerProfile.findOneAndUpdate(
      { user: req.userId },
      { $set: profileData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Buyer profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Buyer profile updated successfully",
      profile,
    });

  } catch (error) {
    console.error("Update buyer profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update buyer profile",
    });
  }
};

