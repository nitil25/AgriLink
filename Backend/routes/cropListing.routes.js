import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { createCropListing, deleteCropListing, getAllCropLisitngs, getCropListById, getMyCropListings, updateCropListing } from "../controller/cropListing.controller.js"
import upload from "../middlewares/upload.js"

const cropLisitingRouter = express.Router()

cropLisitingRouter.get("/" , getAllCropLisitngs)  // get the crop listings can be use by both farmer and buyer
cropLisitingRouter.get("/my-listings", isAuth, getMyCropListings) // get the crop listings of the farmer
cropLisitingRouter.post("/create", isAuth, upload.array("images", 5), createCropListing) // create the crop listing 
cropLisitingRouter.post("/:id", isAuth , upload.array("images",5), updateCropListing) // update the crop listing
cropLisitingRouter.delete("/:id", isAuth , deleteCropListing)  // delete the crop listing
cropLisitingRouter.get("/:id", isAuth,getCropListById ) // get the individual crop lsiting by id 

export default cropLisitingRouter