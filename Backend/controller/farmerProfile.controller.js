import FarmerProfile from "../models/farmerProfile.model.js";
import User from "../models/user.model.js";

const allowedFields = ["farmName", "address", "location", "farmSize", "farmingType", "cropsGrown", "about"]

// Validate GeoJSON coordinates
const isValidLocation = (location) => {
  if (!location || location.type !== "Point") {
    return false;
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
};


const getProfileData = (body) => {
    const data = {}
    for(const field of allowedFields){
        if(body[field] !== undefined){
            data[field] = body[field]
        }
    }
    return data
}

// create farmer profile
export const createFarmerProfile = async(req, res) => {
    try {

        const user = await User.findOne({_id:req.userId}).select("-password")

        if(!user.role === "farmer"){
            return res.status(400).json({
                message:"only farmer can access these"
            })
        }

        const existingProfile = await FarmerProfile.findOne({user:req.userId})

        if(existingProfile){
            return res.status(409).json({
                message:"Farmer profile already exits"
            })
        }

        const profileData = getProfileData(req.body)

        if(!profileData.farmName || !profileData.address){
            return res.status(400).json({
                message:"Farm name and address are required"
            })
        }

        if(profileData.location && !isValidLocation(profileData.location)){
            return res.status(400).json({
                message:"Invalid location coordinates"
            })
        }

        const profile = await FarmerProfile.create({...profileData, user:req.userId})

        return res.status(201).json({
            message:"Farmer profile created successfully",
            profile
        })
    } catch (error) {
        console.log(`Farmer profile error : ${error.message}`)
        return res.status(500).json({
            message:"Failed to create the farmer profile"
        })
    }
}

// get farmer profile
export const getFarmerProfile = async(req, res) => {
    try {

        const user = await User.findOne({_id:req.userId}).select("-password")

        if(!user.role === "farmer"){
            return res.status(400).json({
                message:"only farmer can access these"
            })
        }

        const profile = await FarmerProfile.findOne({user:req.userId}).populate("user","name email phone role")

        if(!profile){
            return res.status(404).json({
                message:"Farmer profile not found"
            })
        }

        return res.status(200).json({
            message:"Profile found",
            profile
        })
    } catch (error) {
        console.log(`Get farmer profile error : ${error.message}`)
        return res.status(500).json({
            message:"Failed to fetch farmer profile"
        })        
    }
}

// update the farmer profile
export const updateFarmerProfile = async(req, res) => {
    try {

        const user = await User.findOne({_id:req.userId}).select("-password")

        if(!user.role === "farmer"){
            return res.status(400).json({
                message:"only farmer can access these"
            })
        }

        const profileData = getProfileData(req.body)

        if(Object.keys(profileData).length === 0){
            return res.status(400).json({
                message:"No valid fields provided for update"
            })
        }

        if(profileData.location && !isValidLocation(profileData.location)){
            return res.status(400).json({
                message:"Invalid location coordinates"
            })
        }

        const profile = await FarmerProfile.findOneAndUpdate({user:req.userId},{$set:profileData},{new:true, runValidators:true})
        if(!profile){
            return res.status(404).json({
                message:"Farmer profile not found"
            })
        }

        return res.status(200).json({
            message:"Farmer profile updated successfully",
            profile
        })

    } catch (error) {
        console.log(`Update farmer details error : ${error.message}`)
        return res.status(500).json({
            message:"Failed to update the farmer details"
        })
    }
}

