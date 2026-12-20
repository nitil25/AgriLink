import express from "express";
import upload from "../middlewares/upload.js";
import { analyzeCrop, getAnalysisById, getMyAnalyses, reviewAnalysis } from "../controller/ai.controller.js";
import isAuth from "../middlewares/isAuth.js";

const aiRouter = express.Router();

aiRouter.post("/analyze-crop", isAuth,  upload.single("image"), analyzeCrop);
aiRouter.get("/my-analyses", isAuth , getMyAnalyses)
aiRouter.get("/analysis/:id", isAuth, getAnalysisById)
aiRouter.patch("/analysis/:id/review", isAuth , reviewAnalysis)

export default aiRouter;
