import express from 'express'
import isAuth from '../middlewares/isAuth.js'
import { createBuyerProfile, getBuyerProfile, updateBuyerProfile } from '../controller/buyerProfile.controller.js'

const buyerProfileRouter = express.Router()

buyerProfileRouter.post("/create", isAuth, createBuyerProfile)
buyerProfileRouter.get("/me", isAuth, getBuyerProfile)
buyerProfileRouter.post("/update", isAuth, updateBuyerProfile)

export default buyerProfileRouter