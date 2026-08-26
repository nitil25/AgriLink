import express from 'express'
import { getUser, signOut, signUp, singIn } from '../controller/auth.controller.js'

const authRoutes = express.Router()

authRoutes.post("/sign-up",signUp)
authRoutes.post("/sign-in",singIn)
authRoutes.get("/sign-out",signOut)
authRoutes.get("/current-user",getUser)

export default authRoutes