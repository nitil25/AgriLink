import React from "react";
import logo from "../assets/image.png";
import supportIMage from "../assets/farmer_working.png";
import { useNavigate } from "react-router-dom";
import { GiReceiveMoney } from "react-icons/gi";
import { CiViewList } from "react-icons/ci";
import {
  FaHandshake,
  FaUser,
  FaSeedling,
  FaTruck,
  FaHeadset,
  FaBookOpen,
  FaShieldHalved,
  FaUsers,
} from "react-icons/fa6";
import Footer from "../components/Footer";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#E5E4E2]">
      <header className="w-full border-b border-gray-300/50">
        <nav className="mx-auto flex w-full max-w-8xl items-center justify-between px-4 py-2 sm:px-6 md:px-8 lg:px-12">
          <div
            onClick={() => navigate("/")}
            className="flex shrink-0 cursor-pointer items-center gap-2 sm:gap-3"
          >
            <img
              src={logo}
              alt="AgriLink logo"
              className="
                h-10 w-10 object-contain
                sm:h-12 sm:w-12
                md:h-14 md:w-14
                lg:h-16 lg:w-16
              "
            />

            <h1
              className="
                text-lg font-semibold
                sm:text-xl
                md:text-2xl
                lg:text-3xl
              "
            >
              Agri<span className="text-green-700">Link</span>
            </h1>
          </div>

          <div className="hidden items-center justify-center gap-5 text-sm font-medium text-gray-800 md:flex lg:gap-8 lg:text-base">
            <a
              href="#features"
              className="transition-colors hover:text-green-700"
            >
              Features
            </a>

            <a href="#works" className="transition-colors hover:text-green-700">
              How it works
            </a>

            <a
              href="#support"
              className="transition-colors hover:text-green-700"
            >
              Support
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              onClick={() => navigate("/login/select-role")}
              className="
                cursor-pointer rounded-lg border border-gray-800
                px-2.5 py-1.5 text-xs font-semibold
                transition-all duration-300
                hover:bg-green-800 hover:text-white
                sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm
                md:rounded-2xl md:px-4 md:text-base
                active:scale-90
              "
            >
              Log In
            </button>

            <button
              onClick={() => navigate("/signup/select-role")}
              className="
                cursor-pointer rounded-lg border border-gray-800
                px-2.5 py-1.5 text-xs font-semibold
                transition-all duration-300
                hover:bg-green-800 hover:text-white
                sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm
                md:rounded-2xl md:px-4 md:text-base
                active:scale-90
              "
            >
              Sign Up
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section
          className="
            mx-auto flex w-full max-w-8xl
            flex-col items-center justify-between
            gap-8 px-4 py-12
            sm:gap-10 sm:px-6 sm:py-16
            md:px-8 md:py-20
            lg:relative lg:flex-row lg:gap-12 lg:px-12 lg:py-24
          "
        >
          <div
            className="
              flex w-full flex-col items-center
              gap-5 text-center
              lg:w-1/2 lg:items-start lg:text-left
            "
          >
            <h1
              className="
                max-w-3xl font-bold leading-[1.1] tracking-tight text-gray-900
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-6xl
                xl:text-7xl
              "
            >
              Agri<span className="text-green-700">Link</span> is an agricultural marketplace platform
            </h1>

            <p
              className="
                max-w-xl text-sm leading-relaxed text-gray-700
                sm:text-base
                md:text-lg
                lg:text-xl
              "
            >
              Connect with farmers, buyers, and agricultural businesses through
              one simple marketplace.
            </p>

            <button
              onClick={() => navigate("/signup/select-role")}
              className="
                w-full max-w-40 cursor-pointer
                rounded-xl border border-gray-900
                bg-green-700 px-4 py-2.5
                text-sm font-semibold text-white
                transition-all duration-300
                hover:bg-green-800 hover:shadow-lg
                sm:max-w-44 sm:px-5 sm:py-3 sm:text-base
                active:scale-90
              "
            >
              Get Started
            </button>
          </div>

          <div
            className="
              flex w-full items-center justify-center
              lg:w-1/2
            "
          >
            <img
              src="https://imgs.search.brave.com/r4ahOk1q7-P2-g-CppGvIAQk7C2DwEJ_E1shRYh8MOc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG5p/Lmljb25zY291dC5j/b20vaWxsdXN0cmF0/aW9uL3ByZW1pdW0v/dGh1bWIvdXNpbmct/bGlnaHQtdHJhY3Rv/ci1jdWx0aXZhdGUt/ZmFybS1pbGx1c3Ry/YXRpb24tZG93bmxv/YWQtaW4tc3ZnLXBu/Zy1naWYtZmlsZS1m/b3JtYXRzLS1mYXJt/aW5nLWxhbmQtZmll/bGQtcGFjay1hZ3Jp/Y3VsdHVyZS1pbGx1/c3RyYXRpb25zLTEw/MjA3Mjg1LnBuZw"
              alt="Agricultural farming illustration"
              className="
                h-auto w-full object-contain
                max-w-70
                sm:max-w-sm
                md:max-w-md
                lg:max-w-lg
                xl:max-w-xl
              "
            />
          </div>
        </section>
      </main>

      <section
        id="features"
        className="w-full px-4 py-12 sm:px-6 sm:py-16 md:px-8 lg:px-12"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8 text-center sm:mb-10">
            <h2
              className="
                text-2xl font-bold text-gray-900
                sm:text-3xl
                md:text-4xl
              "
            >
              Why Choose Agri<span className="text-green-700">Link</span>?
            </h2>

            <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-700 sm:text-base">
              Everything you need to connect, trade, and grow in one
              agricultural marketplace.
            </p>
          </div>

          <div
            className="
              grid w-full grid-cols-1 gap-5
              sm:grid-cols-2
              lg:grid-cols-3
              lg:gap-6
            "
          >
            <div
              className="
                flex h-full flex-col items-center
                rounded-2xl border-2 border-green-500
                bg-white/30 px-5 py-6 text-center
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
                sm:px-6
              "
            >
              <span
                className="
                  flex items-center justify-center
                  rounded-full bg-green-300
                  p-3 sm:p-4
                "
              >
                <FaHandshake className="text-3xl sm:text-4xl" />
              </span>

              <h2
                className="
                  mt-4 text-xl font-semibold
                  sm:text-2xl
                "
              >
                Verified Farms
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-800 sm:text-base">
                Connect directly with verified farmers, ensuring fresh, quality
                produce and building trust in every transaction.
              </p>
            </div>

            <div
              className="
                flex h-full flex-col items-center
                rounded-2xl border-2 border-green-500
                bg-white/30 px-5 py-6 text-center
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
                sm:px-6
              "
            >
              <span
                className="
                  flex items-center justify-center
                  rounded-full bg-green-300
                  p-3 sm:p-4
                "
              >
                <GiReceiveMoney className="text-3xl sm:text-4xl" />
              </span>

              <h2
                className="
                  mt-4 text-xl font-semibold
                  sm:text-2xl
                "
              >
                Secure Escrow Payments
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-800 sm:text-base">
                Secure escrow payments with verified farmers, ensuring safe and
                transparent transactions.
              </p>
            </div>

            <div
              className="
                flex h-full flex-col items-center
                rounded-2xl border-2 border-green-500
                bg-white/30 px-5 py-6 text-center
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
                sm:px-6
              "
            >
              <span
                className="
                  flex items-center justify-center
                  rounded-full bg-green-300
                  p-3 sm:p-4
                "
              >
                <CiViewList className="text-3xl sm:text-4xl" />
              </span>

              <h2
                className="
                  mt-4 text-xl font-semibold
                  sm:text-2xl
                "
              >
                Direct Listings
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-800 sm:text-base">
                List your produce, reach buyers instantly, and grow your
                agricultural business.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="works"
        className="w-full px-4 py-14 sm:px-6 sm:py-16 md:px-8 lg:px-12"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-12 text-center sm:mb-14">
            <h2
              className="
              text-2xl font-bold tracking-wide text-green-900
              sm:text-3xl
              md:text-4xl"
            >
              HOW IT WORKS
            </h2>

            <p
              className="
              mx-auto mt-2 max-w-xl
              text-sm text-gray-700
              sm:text-base"
            >
              Simple steps to connect, trade and grow together
            </p>
          </div>

          <div
            className="
            grid grid-cols-1 gap-12
            md:grid-cols-4 md:gap-4"
          >
            <div className="relative flex flex-col items-center text-center">
              <div
                className="
                relative z-10 flex h-20 w-20
                items-center justify-center
                rounded-full bg-green-100
                sm:h-24 sm:w-24"
              >
                <FaUser className="text-3xl text-green-700 sm:text-4xl" />
              </div>

              <span className="mt-4 text-sm font-semibold text-green-700">
                1.
              </span>

              <h3 className="mt-1 text-lg font-semibold text-gray-900 sm:text-xl">
                Create Account
              </h3>

              <p
                className="
                mt-2 max-w-55
                text-sm leading-relaxed text-gray-700
                sm:text-base"
              >
                Sign up as a farmer or buyer in just a few minutes.
              </p>

              <div
                className="
                absolute left-[calc(50%+48px)]
                top-10 hidden
                w-[calc(100%-96px)]
                border-t-2 border-dashed border-green-600
                md:block"
              />
            </div>

            <div className="relative flex flex-col items-center text-center">
              <div
                className="
                relative z-10 flex h-20 w-20
                items-center justify-center
                rounded-full bg-green-100
                sm:h-24 sm:w-24"
              >
                <FaSeedling className="text-3xl text-green-700 sm:text-4xl" />
              </div>

              <span className="mt-4 text-sm font-semibold text-green-700">
                2.
              </span>

              <h3 className="mt-1 text-lg font-semibold text-gray-900 sm:text-xl">
                Browse or List
              </h3>

              <p
                className="
                mt-2 max-w-55
                text-sm leading-relaxed text-gray-700
                sm:text-base"
              >
                Browse fresh produce or list your crops with details and price.
              </p>

              <div
                className="
                absolute left-[calc(50%+48px)]
                top-10 hidden
                w-[calc(100%-96px)]
                border-t-2 border-dashed border-green-600
                md:block"
              />
            </div>

            <div className="relative flex flex-col items-center text-center">
              <div
                className="
                relative z-10 flex h-20 w-20
                items-center justify-center
                rounded-full bg-green-100
                sm:h-24 sm:w-24"
              >
                <FaHandshake className="text-3xl text-green-700 sm:text-4xl" />
              </div>

              <span className="mt-4 text-sm font-semibold text-green-700">
                3.
              </span>

              <h3 className="mt-1 text-lg font-semibold text-gray-900 sm:text-xl">
                Connect & Trade
              </h3>

              <p
                className="
                mt-2 max-w-55
                text-sm leading-relaxed text-gray-700
                sm:text-base"
              >
                Connect directly, negotiate and place orders securely on the
                platform.
              </p>

              <div
                className="
                absolute left-[calc(50%+48px)]
                top-10 hidden
                w-[calc(100%-96px)]
                border-t-2 border-dashed border-green-600
                md:block"
              />
            </div>

            <div className="relative flex flex-col items-center text-center">
              <div
                className="
                relative z-10 flex h-20 w-20
                items-center justify-center
                rounded-full bg-green-100
                sm:h-24 sm:w-24"
              >
                <FaTruck className="text-3xl text-green-700 sm:text-4xl" />
              </div>

              <span className="mt-4 text-sm font-semibold text-green-700">
                4.
              </span>

              <h3 className="mt-1 text-lg font-semibold text-gray-900 sm:text-xl">
                Delivery & Grow
              </h3>

              <p
                className="
                mt-2 max-w-55
                text-sm leading-relaxed text-gray-700
                sm:text-base"
              >
                Complete delivery, make secure payment and build long-term
                trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support section */}
      {/* ================= SUPPORT ================= */}
      <section
        id="support"
        className="w-full px-4 py-14sm:px-6 sm:py-16 md:px-8 lg:px-12 lg:py-20
  "
      >
        <div className="mx-auto w-full max-w-7xl">
          {/* Section Heading */}
          <div className="mb-10 text-center sm:mb-14">
            <h2
              className="text-2xl font-bold tracking-wide text-green-900 sm:text-3xl md:text-4xl
        "
            >
              WE'RE HERE TO SUPPORT YOU
            </h2>

            <p
              className="mt-2 text-sm text-gray-700 sm:text-base
        "
            >
              Our team is always ready to help you grow
            </p>
          </div>

          {/* Support Content */}
          <div
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2
      "
          >
            {/* ================= LEFT SIDE ================= */}
            <div className="flex flex-col gap-7">
              {/* Support Item 1 */}
              <div className="flex items-start gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 sm:h-14 sm:w-14
            "
                >
                  <FaHeadset className="text-xl text-green-700 sm:text-2xl" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
                    24/7 Customer Support
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-gray-700 sm:text-base">
                    Get help anytime with our dedicated support team.
                  </p>
                </div>
              </div>

              {/* Support Item 2 */}
              <div className="flex items-start gap-4">
                <div
                  className=" flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 sm:h-14 sm:w-14
            "
                >
                  <FaBookOpen className="text-xl text-green-700 sm:text-2xl" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
                    Knowledge Center
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-gray-700 sm:text-base">
                    Access guides, tips and resources to grow better.
                  </p>
                </div>
              </div>

              {/* Support Item 3 */}
              <div className="flex items-start gap-4">
                <div
                  className=" flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 sm:h-14 sm:w-14
            "
                >
                  <FaShieldHalved className="text-xl text-green-700 sm:text-2xl" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
                    Safe & Secure
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-gray-700 sm:text-base">
                    Your data and transactions are always protected.
                  </p>
                </div>
              </div>

              {/* Support Item 4 */}
              <div className="flex items-start gap-4">
                <div
                  className=" flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 sm:h-14 sm:w-14
            "
                >
                  <FaUsers className="text-xl text-green-700 sm:text-2xl" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
                    Farmer Community
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-gray-700 sm:text-base">
                    Join a growing community of farmers and buyers.
                  </p>
                </div>
              </div>
            </div>

            {/* ================= RIGHT SIDE ================= */}
            <div className="flex w-full items-center justify-center">
              <div
                className=" w-full overflow-hidden rounded-2xl  bg-green-100
          "
              >
                <img
                  src={supportIMage}
                  alt="Farmer working in agricultural field"
                  className=" h-auto w-full object-cover
            "
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer section */}
      <section
        id="support"
        className="w-full px-4 py-14sm:px-6 sm:py-16 md:px-8 lg:px-12"
      >
        <Footer />
      </section>
    </div>
  );
};

export default LandingPage;
