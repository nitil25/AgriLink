import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import connectDB from "./config/connectDB.js"
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.routes.js'
import farmerProfileRouter from './routes/farmerProfile.routes.js'
import buyerProfileRouter from './routes/buyerProfile.routes.js'
import cropLisitingRouter from './routes/cropListing.routes.js'
import aiRouter from './routes/ai.routes.js'
import marketRouter from './routes/marketPrice.route.js'

const app = express()

const PORT = process.env.PORT || 8000

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

// All the apis
app.use("/api/auth",authRoutes)
app.use("/api/farmer/profile", farmerProfileRouter)
app.use("/api/buyer/profile", buyerProfileRouter)
app.use("/api/crops", cropLisitingRouter)
app.use("/api/ai", aiRouter)
app.use("/api/market-prices", marketRouter)



app.listen(PORT,()=>{
    connectDB()
    console.log(`Server is running on the port ${PORT}`)
})