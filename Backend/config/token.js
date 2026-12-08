import jwt from 'jsonwebtoken'

const generateToken = async(userId, role) =>{
    try {
        const token = await jwt.sign({userId, role}, process.env.JWT_SECRET)
        return token
    } catch (error) {
        console.log("JWT token generation error")
    }
}

export default generateToken