import express from 'express'
import isAuth from "../middlewares/isAuth.js"
import { createFarmerProfile, getFarmerProfile, updateFarmerProfile } from "../controller/farmerProfile.controller.js"

const farmerProfileRouter = express.Router()

farmerProfileRouter.post("/create", isAuth, createFarmerProfile)
farmerProfileRouter.get("/me", isAuth, getFarmerProfile)
farmerProfileRouter.post("/update", isAuth, updateFarmerProfile)

export default farmerProfileRouter