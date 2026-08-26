import React from 'react'
import logo from "../assets/image.png";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

const Footer = () => {
  return (
<footer className="w-full bg-green-950 text-white">

  <div className="mx-auto w-full max-w-8xl px-4 py-12 sm:px-6 md:px-8 lg:px-12">

    <div
      className="
        grid grid-cols-1 gap-10
        sm:grid-cols-2
        lg:grid-cols-4
      "
    >

      {/* ================= BRAND ================= */}
      <div className="sm:col-span-2 lg:col-span-1">

        <div
          className="flex cursor-pointer items-center gap-3"
          onClick={() => navigate("/")}
        >
          <img
            src={logo}
            alt="AgriLink logo"
            className="h-12 w-12 object-contain"
          />

          <h2 className="text-2xl font-bold">
            Agri<span className="text-green-700">Link</span>
          </h2>
        </div>

        <p
          className="
            mt-4 max-w-sm
            text-sm leading-relaxed text-green-100
            sm:text-base
          "
        >
          Connecting farmers, buyers, and agricultural businesses
          through one simple and trusted marketplace.
        </p>

        {/* Social Icons */}
        <div className="mt-6 flex items-center gap-3">

          <a
            href="#"
            aria-label="Facebook"
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full bg-green-900
              transition-all duration-300
              hover:bg-green-700
            "
          >
            <FaFacebookF size={15} />
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full bg-green-900
              transition-all duration-300
              hover:bg-green-700
            "
          >
            <FaInstagram size={15} />
          </a>

          <a
            href="#"
            aria-label="Twitter"
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full bg-green-900
              transition-all duration-300
              hover:bg-green-700
            "
          >
            <FaTwitter size={15} />
          </a>

          <a
            href="#"
            aria-label="LinkedIn"
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full bg-green-900
              transition-all duration-300
              hover:bg-green-700
            "
          >
            <FaLinkedinIn size={15} />
          </a>

        </div>

      </div>


      {/* ================= QUICK LINKS ================= */}
      <div>

        <h3 className="text-lg font-semibold">
          Quick Links
        </h3>

        <ul className="mt-5 space-y-3 text-sm text-green-100">

          <li>
            <a
              href="#features"
              className="transition-colors hover:text-white"
            >
              Features
            </a>
          </li>

          <li>
            <a
              href="#works"
              className="transition-colors hover:text-white"
            >
              How It Works
            </a>
          </li>

          <li>
            <a
              href="#support"
              className="transition-colors hover:text-white"
            >
              Support
            </a>
          </li>

          <li>
            <button
              onClick={() => navigate("/login")}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Login
            </button>
          </li>

          <li>
            <button
              onClick={() => navigate("/signup")}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Sign Up
            </button>
          </li>

        </ul>

      </div>


      {/* ================= FOR USERS ================= */}
      <div>

        <h3 className="text-lg font-semibold">
          For Users
        </h3>

        <ul className="mt-5 space-y-3 text-sm text-green-100">

          <li>
            <a
              href="#"
              className="transition-colors hover:text-white"
            >
              For Farmers
            </a>
          </li>

          <li>
            <a
              href="#"
              className="transition-colors hover:text-white"
            >
              For Buyers
            </a>
          </li>

          <li>
            <a
              href="#"
              className="transition-colors hover:text-white"
            >
              List Your Produce
            </a>
          </li>

          <li>
            <a
              href="#"
              className="transition-colors hover:text-white"
            >
              Browse Produce
            </a>
          </li>

          <li>
            <a
              href="#"
              className="transition-colors hover:text-white"
            >
              Help Center
            </a>
          </li>

        </ul>

      </div>


      {/* ================= CONTACT ================= */}
      <div>

        <h3 className="text-lg font-semibold">
          Contact Us
        </h3>

        <ul className="mt-5 space-y-4 text-sm text-green-100">

          <li>
            <a
              href="mailto:support@agrilink.com"
              className="transition-colors hover:text-white"
            >
              support@agrilink.com
            </a>
          </li>

          <li>
            <a
              href="tel:+919876543210"
              className="transition-colors hover:text-white"
            >
              +91 98765 43210
            </a>
          </li>

          <li>
            Maharashtra, India
          </li>

        </ul>

      </div>

    </div>


    {/* ================= DIVIDER ================= */}
    <div className="my-10 border-t border-green-800" />


    {/* ================= FOOTER BOTTOM ================= */}
    <div
      className="
        flex flex-col items-center
        justify-between gap-4
        text-center text-sm text-green-200
        md:flex-row md:text-left
      "
    >

      <p>
        © {new Date().getFullYear()} Agri<span className="text-green-700">Link</span>. All rights reserved.
      </p>

      <div className="flex items-center gap-5">

        <a
          href="#"
          className="transition-colors hover:text-white"
        >
          Privacy Policy
        </a>

        <a
          href="#"
          className="transition-colors hover:text-white"
        >
          Terms & Conditions
        </a>

      </div>

    </div>

  </div>

</footer>
  )
}

export default Footer
