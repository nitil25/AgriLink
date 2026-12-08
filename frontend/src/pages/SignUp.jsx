import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaShieldHalved,
  FaUsers,
  FaLeaf,
} from "react-icons/fa6";

import logo from "../assets/image.png";
import signupImage from "../assets/singup-image.png";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

const Signup = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { action } = useParams();
  const dispatch = useDispatch();

  const role = location.state?.role;

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  // If user comes to signup without selecting a role
  useEffect(() => {
    if (!role) {
      navigate(`/${action}/select-role`);
    }
  }, [role, action, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${serverUrl}/api/auth/sign-up`,
        {
          ...formData,
          role,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Signup response:", response.data);

      // Save the newly created user in Redux
      dispatch(setUserData(response.data.user));

      // Clear form
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
      });

      // Navigate using the NEW user returned by backend
      navigate(`/${response.data.user.role}`);
    } catch (error) {
      console.error(
        "Sign up error:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f8ed]">
      <div className="mx-auto flex min-h-screen w-full max-w-[1500px]">

        {/* ================= LEFT SIDE ================= */}

        <div
          className="
            relative hidden w-1/2
            overflow-hidden
            bg-[#edf5df]
            lg:flex lg:flex-col
          "
        >
          {/* Brand */}
          <div className="relative z-10 px-10 pt-10 xl:px-14">
            <div
              className="flex cursor-pointer items-center gap-3"
              onClick={() => navigate("/")}
            >
              <img
                src={logo}
                alt="AgriLink"
                className="h-12 w-12 object-contain"
              />

              <span className="text-3xl font-bold text-green-900">
                AgriLink
              </span>
            </div>

            <h1 className="mt-12 max-w-lg text-4xl font-bold leading-tight text-green-950 xl:text-5xl">
              Connecting Farmers,
              <br />
              Buyers & Businesses
              <br />
              for a Better Tomorrow
            </h1>

            <div className="mt-5 h-1 w-14 rounded-full bg-green-700" />

            <p className="mt-5 max-w-md text-base leading-7 text-gray-700">
              Join AgriLink and become a part of a trusted agricultural
              marketplace.
            </p>
          </div>

          {/* Illustration */}
          <div className="relative mt-auto w-full">
            <img
              src={signupImage}
              alt="Farmers and buyers"
              className="w-full object-cover"
            />
          </div>

          {/* Bottom Features */}
          <div
            className="
              grid grid-cols-3
              bg-green-950
              px-6 py-7
              text-white
              xl:px-10
            "
          >
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-900">
                <FaShieldHalved className="text-xl text-green-200" />
              </div>

              <h3 className="mt-3 text-sm font-semibold">
                Trusted & Secure
              </h3>

              <p className="mt-1 max-w-[150px] text-xs leading-5 text-green-200">
                Safe transactions and data protection
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-900">
                <FaUsers className="text-xl text-green-200" />
              </div>

              <h3 className="mt-3 text-sm font-semibold">
                Support 24/7
              </h3>

              <p className="mt-1 max-w-[150px] text-xs leading-5 text-green-200">
                We are here to help you anytime
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-900">
                <FaLeaf className="text-xl text-green-200" />
              </div>

              <h3 className="mt-3 text-sm font-semibold">
                Grow Together
              </h3>

              <p className="mt-1 max-w-[150px] text-xs leading-5 text-green-200">
                Building stronger agri communities
              </p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div
          className="
            flex w-full items-center justify-center
            bg-white px-5
            sm:px-8
            lg:w-1/2
            lg:px-12
            xl:px-20
          "
        >
          <div className="w-full max-w-[500px] -mt-35">

            {/* Mobile Logo */}
            <div className="mb-8 flex justify-center lg:hidden">
              <div
                className="flex cursor-pointer items-center gap-2"
                onClick={() => navigate("/")}
              >
                <img
                  src={logo}
                  alt="AgriLink"
                  className="h-10 w-10 object-contain"
                />

                <span className="text-2xl font-bold text-green-900">
                  AgriLink
                </span>
              </div>
            </div>

            {/* Heading */}
            <div className="text-center">
              <h2 className="text-3xl font-bold text-green-950">
                Create Your Account
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Sign up to get started with AgriLink
              </p>
            </div>

            {/* ================= FORM ================= */}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Full Name
                </label>

                <div className="relative">
                  <FaUser
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-gray-500
                    "
                  />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="
                      h-14 w-full rounded-xl
                      border border-gray-300
                      bg-white
                      pl-12 pr-4
                      text-sm text-gray-900
                      outline-none
                      transition
                      placeholder:text-gray-400
                      focus:border-green-600
                      focus:ring-2
                      focus:ring-green-100
                    "
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Email Address
                </label>

                <div className="relative">
                  <FaEnvelope
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-gray-500
                    "
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                    className="
                      h-14 w-full rounded-xl
                      border border-gray-300
                      bg-white
                      pl-12 pr-4
                      text-sm text-gray-900
                      outline-none
                      transition
                      placeholder:text-gray-400
                      focus:border-green-600
                      focus:ring-2
                      focus:ring-green-100
                    "
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Phone Number
                </label>

                <div className="relative">
                  <FaPhone
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-gray-500
                    "
                  />

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                    className="
                      h-14 w-full rounded-xl
                      border border-gray-300
                      bg-white
                      pl-12 pr-4
                      text-sm text-gray-900
                      outline-none
                      transition
                      placeholder:text-gray-400
                      focus:border-green-600
                      focus:ring-2
                      focus:ring-green-100
                    "
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Password
                </label>

                <div className="relative">
                  <FaLock
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      text-gray-500
                    "
                  />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={6}
                    className="
                      h-14 w-full rounded-xl
                      border border-gray-300
                      bg-white
                      pl-12 pr-12
                      text-sm text-gray-900
                      outline-none
                      transition
                      placeholder:text-gray-400
                      focus:border-green-600
                      focus:ring-2
                      focus:ring-green-100
                    "
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    className="
                      absolute right-4 top-1/2
                      -translate-y-1/2
                      cursor-pointer
                      text-gray-500
                      hover:text-green-700
                    "
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  Password must be at least 6 characters
                </p>
              </div>

              {/* Sign Up Button */}
              <button
                type="submit"
                className="
                  flex h-14 w-full
                  cursor-pointer items-center
                  justify-center
                  rounded-xl
                  bg-green-700
                  text-base font-semibold
                  text-white
                  transition-all
                  hover:bg-green-800
                  active:scale-[0.99]
                "
              >
                Sign Up
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 py-1">
                <div className="h-px flex-1 bg-gray-200" />

                <span className="text-sm text-gray-500">
                  or
                </span>

                <div className="h-px flex-1 bg-gray-200" />
              </div>

              {/* Google */}
              <button
                type="button"
                className="
                  flex h-14 w-full
                  cursor-pointer items-center
                  justify-center gap-3
                  rounded-xl
                  border border-gray-300
                  bg-white
                  text-sm font-semibold
                  text-gray-800
                  transition
                  hover:bg-gray-50
                "
              >
                <FaGoogle className="text-red-500" />
                Sign up with Google
              </button>
            </form>

            {/* Login */}
            <p className="mt-7 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="
                  font-semibold
                  text-green-700
                  hover:text-green-800
                "
              >
                Log In
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
