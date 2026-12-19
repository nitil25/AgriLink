import generateToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

// Sign up controller method POST /api/auth/sign-up
export const signUp = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    if (!name || !email || !phone || !password || !role) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const isExisting = await User.findOne({ email });

    if (isExisting) {
      return res.status(409).json({
        message: "User already exits",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role,
    });

    const token = await generateToken(user._id, user.role);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path:"/"
    });

    return res.status(201).json({
      message: "Account created successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: `Sign up error ${error}`,
    });
  }
};

// Sign in controller method POST /api/auth/sign-in
export const singIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please fill all the fields",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "Invalid email or password",
      });
    }

    const isPassword = await bcrypt.compare(password, user.password);

    if(!isPassword){
      return res.status(400).json({
        message:"Invalid email or password"
      })
    }

    const token = await generateToken(user._id, user.role);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path:"/"
    });
    
    return res.status(200).json({
      message: "User logged in successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(`Sign in error : ${error}`);
    return res.status(400).json({
        message:`Log in error : ${error}`
    })
  }
};

// sign-out controller method GET /api/auth/sign-out
export const signOut = async(req,res) => {
    try {
        res.clearCookie("token")

        return res.status(200).json({
            message:"Logout successfully"
        })
    } catch (error) {
        console.log(`Logout error : ${error}`)
        return res.status(400).json({
            message:`Logout error : ${error}`
        })
    }
}

// get current user controller method GET /api/user we will create this in the user.controller.js
export const getUser = async(req,res) => {
  try {
    const userId = req.userId

    const user = await User.findById(userId).select("-password")

    if(!user){
      return res.status(404).json({
        message:"User not found"
      })
    }

    return res.status(200).json({
      user
    })

  } catch (error) {
    console.log(`Get current user : ${error}`) 
    return res.status(400).json({
      message:`Can't find you`
    })   
  }
}