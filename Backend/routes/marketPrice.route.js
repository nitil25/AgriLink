import express from "express"
import { compareCropListingWithMarket, fetchMarketPrices } from "../controller/marketPrice.controller.js"
import isAuth from "../middlewares/isAuth.js"

const marketRouter = express.Router()

marketRouter.get("/", fetchMarketPrices)
marketRouter.get("/compare/:listingId",isAuth, compareCropListingWithMarket)

export default marketRouter