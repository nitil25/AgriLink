import express from "express";
import upload from "../middlewares/upload.js";
import { analyzeCrop } from "../controller/ai.controller.js";
import isAuth from "../middlewares/isAuth.js";

const aiRouter = express.Router();

aiRouter.post("/analyze-crop", isAuth,  upload.single("image"), analyzeCrop);

export default aiRouter;
