import express from 'express'
import { getUser, signOut, signUp, singIn } from '../controller/auth.controller.js'
import isAuth from '../middlewares/isAuth.js'

const authRoutes = express.Router()

authRoutes.post("/sign-up",signUp)
authRoutes.post("/sign-in",singIn)
authRoutes.get("/sign-out",signOut)
authRoutes.get("/current-user", isAuth, getUser)

export default authRoutes