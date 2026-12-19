import jwt from 'jsonwebtoken'

const isAuth = async(req,res,next) => {
    try {
        const token = req.cookies.token
        console.log(token)

        if(!token){
            return res.status(404).json({
                message:"user not found"
            })
        }

        const verifyToken = await jwt.verify(token, process.env.JWT_SECRET)

        req.userId = verifyToken.userId

        next()

    } catch (error) {
        console.log(`isAuth error : ${error}`)
    }
}

export default isAuth