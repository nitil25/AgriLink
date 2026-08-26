import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import logo from "../assets/image.png";
import farmerpfp from "../assets/farmerpfp.png";
import buyerpfp from "../assets/buyerpfp.png";
import rightImage from "../assets/everyone_image.png";
import { FaTractor } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import { FiArrowRight, FiCheck } from "react-icons/fi";

const SelectRole = () => {
  const [role, setRole] = useState("");

  const { action } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (action !== "login" && action !== "signup") {
      navigate("/signup/select-role", { replace: true });
    }
  }, [action, navigate]);

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleContinue = () => {
    if (!role) return;

    navigate(`/${action}`, {
      state: {
        role,
      },
    });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#E5E4E2] text-gray-900">

      {/* =====================================================
          HEADER
      ====================================================== */}
      <header className="sticky top-0 z-50 border-b border-gray-300/40 bg-[#E5E4E2]/90 backdrop-blur-md">

        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:px-8 lg:px-10">

          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="
              group flex cursor-pointer items-center gap-2
              rounded-xl px-1 py-1
              transition-all duration-300
              hover:scale-[1.02]
              focus:outline-none
            "
          >
            <img
              src={logo}
              alt="AgriLink logo"
              className="
                h-9 w-9 object-contain
                transition-transform duration-500
                group-hover:rotate-6 group-hover:scale-110
                sm:h-11 sm:w-11
                md:h-13 md:w-13
                lg:h-14 lg:w-14
              "
            />

            <h1
              className="
                text-lg font-bold tracking-tight
                sm:text-xl
                md:text-2xl
                lg:text-3xl
              "
            >
              Agri<span className="text-green-700">Link</span>
            </h1>
          </button>


          {/* Login / Signup button */}
          <button
            onClick={() =>
              navigate(
                action === "signup"
                  ? "/login/select-role"
                  : "/signup/select-role"
              )
            }
            className="
              group flex cursor-pointer items-center gap-2
              rounded-full border border-gray-800
              bg-transparent
              px-4 py-2
              text-xs font-semibold
              transition-all duration-300
              hover:border-green-700
              hover:bg-green-700
              hover:text-white
              hover:shadow-lg
              hover:shadow-green-700/20
              active:scale-95
              sm:px-5 sm:py-2.5 sm:text-sm
              md:px-6 md:py-3 md:text-base
            "
          >
            {action === "signup" ? "Log In" : "Sign Up"}

            <FiArrowRight
              className="
                transition-transform duration-300
                group-hover:translate-x-1
              "
            />
          </button>

        </nav>
      </header>


      {/* MAIN*/}
      <main className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-10 lg:py-20">

        
        <div
          className="
            pointer-events-none absolute
            -left-20 top-20
            h-48 w-48
            rounded-full
            bg-green-300/20
            blur-3xl
            sm:h-64 sm:w-64
          "
        />

        <div
          className="
            pointer-events-none absolute
            -right-20 bottom-10
            h-48 w-48
            rounded-full
            bg-green-400/10
            blur-3xl
            sm:h-72 sm:w-72
          "
        />


        <div
          className="
            relative grid grid-cols-1
            items-center
            gap-12

            md:grid-cols-2
            md:gap-10

            lg:gap-20
          "
        >

          {/* LEFT SECTION */}
          <section className="flex flex-col items-center md:items-start md:text-left">
            <div
              className="
                mb-5 inline-flex items-center gap-2
                rounded-full
                border border-green-700/20
                bg-green-700/10
                px-4 py-2
                text-xs font-semibold
                text-green-800
                shadow-sm
                animate-[fadeIn_0.6s_ease-out]
                sm:text-sm
              "
            >
              <span className="h-2 w-2 rounded-full bg-green-600 animate-pulse" />

              Welcome to AgriLink
            </div>


            
            <h1
              className="
                max-w-xl
                text-center
                text-3xl font-extrabold
                leading-tight tracking-tight
                text-gray-900

                sm:text-4xl

                md:text-left
                md:text-4xl

                lg:text-5xl

                xl:text-6xl
              "
            >
              Join the{" "}
              <span className="text-green-700">
                AgriLink
              </span>{" "}
              ecosystem
            </h1>


            <h2
              className="
                mt-3
                text-center
                text-lg font-medium
                text-gray-600

                sm:text-xl

                md:text-left
                md:text-2xl

                lg:text-3xl
              "
            >
              Start your journey with us.
            </h2>


            <p
              className="
                mt-4
                max-w-lg
                text-center
                text-sm leading-relaxed
                text-gray-500

                sm:text-base

                md:text-left
                md:text-lg
              "
            >
              Choose your role to get started and unlock
              an experience designed specifically for you.
            </p>


            <div className="mt-8 w-full">

              <p
                className="
                  mb-4
                  text-center
                  text-sm font-semibold
                  uppercase tracking-widest
                  text-gray-500

                  md:text-left
                "
              >
                I am a...
              </p>


              {/* ROLE CARDS */}
              <div
                className="
                  grid w-full max-w-xl
                  grid-cols-2
                  gap-3

                  sm:gap-5
                "
              >

                {/* ================= FARMER ================= */}
                <button
                  type="button"
                  onClick={() => handleRoleSelect("farmer")}
                  className={`
                    group relative
                    flex cursor-pointer
                    flex-col items-center justify-center
                    overflow-hidden
                    rounded-2xl
                    border
                    p-3

                    transition-all
                    duration-300
                    ease-out

                    sm:rounded-3xl
                    sm:p-5
                    md:p-6

                    ${
                      role === "farmer"
                        ? `
                          border-green-600
                          bg-green-50
                          shadow-xl
                          shadow-green-700/15
                          -translate-y-1
                        `
                        : `
                          border-gray-300/70
                          bg-white/60
                          shadow-sm
                          hover:-translate-y-1.5
                          hover:border-green-500
                          hover:bg-green-50/70
                          hover:shadow-xl
                          hover:shadow-green-700/10
                        `
                    }
                  `}
                >

                  {/* Selected check */}
                  <div
                    className={`
                      absolute right-3 top-3
                      flex h-6 w-6
                      items-center justify-center
                      rounded-full
                      bg-green-600
                      text-white
                      transition-all duration-300

                      ${
                        role === "farmer"
                          ? "scale-100 opacity-100"
                          : "scale-50 opacity-0"
                      }
                    `}
                  >
                    <FiCheck size={14} />
                  </div>


                  {/* Image */}
                  <div
                    className={`
                      relative
                      flex
                      h-24 w-24
                      items-center justify-center
                      overflow-hidden
                      rounded-full

                      sm:h-32 sm:w-32
                      md:h-36 md:w-36

                      transition-all duration-500

                      ${
                        role === "farmer"
                          ? "ring-4 ring-green-500/30"
                          : "group-hover:ring-4 group-hover:ring-green-500/20"
                      }
                    `}
                  >
                    <img
                      src={farmerpfp}
                      alt="Farmer"
                      className="
                        h-full w-full object-cover
                        transition-transform duration-500
                        group-hover:scale-110
                      "
                    />
                  </div>


                  <p
                    className={`
                      mt-4
                      text-base font-bold
                      transition-colors duration-300

                      sm:text-lg
                      md:text-xl

                      ${
                        role === "farmer"
                          ? "text-green-700"
                          : "text-gray-800 group-hover:text-green-700"
                      }
                    `}
                  >
                    Farmer
                  </p>

                  <p
                    className="
                      mt-1
                      text-center
                      text-xs
                      text-gray-500
                      sm:text-sm
                    "
                  >
                    Grow & sell produce
                  </p>

                </button>


                {/* ================= BUYER ================= */}
                <button
                  type="button"
                  onClick={() => handleRoleSelect("buyer")}
                  className={`
                    group relative
                    flex cursor-pointer
                    flex-col items-center justify-center
                    overflow-hidden
                    rounded-2xl
                    border
                    p-3

                    transition-all
                    duration-300
                    ease-out

                    sm:rounded-3xl
                    sm:p-5
                    md:p-6

                    ${
                      role === "buyer"
                        ? `
                          border-green-600
                          bg-green-50
                          shadow-xl
                          shadow-green-700/15
                          -translate-y-1
                        `
                        : `
                          border-gray-300/70
                          bg-white/60
                          shadow-sm
                          hover:-translate-y-1.5
                          hover:border-green-500
                          hover:bg-green-50/70
                          hover:shadow-xl
                          hover:shadow-green-700/10
                        `
                    }
                  `}
                >

                  {/* Selected check */}
                  <div
                    className={`
                      absolute right-3 top-3
                      flex h-6 w-6
                      items-center justify-center
                      rounded-full
                      bg-green-600
                      text-white
                      transition-all duration-300

                      ${
                        role === "buyer"
                          ? "scale-100 opacity-100"
                          : "scale-50 opacity-0"
                      }
                    `}
                  >
                    <FiCheck size={14} />
                  </div>


                  {/* Image */}
                  <div
                    className={`
                      relative
                      flex
                      h-24 w-24
                      items-center justify-center
                      overflow-hidden
                      rounded-full

                      sm:h-32 sm:w-32
                      md:h-36 md:w-36

                      transition-all duration-500

                      ${
                        role === "buyer"
                          ? "ring-4 ring-green-500/30"
                          : "group-hover:ring-4 group-hover:ring-green-500/20"
                      }
                    `}
                  >
                    <img
                      src={buyerpfp}
                      alt="buyer"
                      className="
                        h-full w-full object-cover
                        transition-transform duration-500
                        group-hover:scale-110
                      "
                    />
                  </div>


                  <p
                    className={`
                      mt-4
                      text-base font-bold
                      transition-colors duration-300

                      sm:text-lg
                      md:text-xl

                      ${
                        role === "buyer"
                          ? "text-green-700"
                          : "text-gray-800 group-hover:text-green-700"
                      }
                    `}
                  >
                    Buyer
                  </p>

                  <p
                    className="
                      mt-1
                      text-center
                      text-xs
                      text-gray-500
                      sm:text-sm
                    "
                  >
                    Discover fresh produce
                  </p>

                </button>

              </div>


              {/* =================================================
                  CONTINUE BUTTON
              ================================================== */}
              <button
                type="button"
                disabled={!role}
                onClick={handleContinue}
                className={`
                  group
                  mt-6
                  flex w-full max-w-xl
                  items-center justify-center
                  gap-2
                  rounded-2xl
                  px-6 py-3.5
                  text-sm font-bold

                  transition-all duration-300

                  sm:py-4 sm:text-base

                  ${
                    role
                      ? `
                        cursor-pointer
                        bg-green-700
                        text-white
                        shadow-lg
                        shadow-green-700/20

                        hover:bg-green-800
                        hover:shadow-xl
                        hover:shadow-green-700/30
                        hover:-translate-y-0.5

                        active:translate-y-0
                        active:scale-[0.98]
                      `
                      : `
                        cursor-not-allowed
                        bg-gray-300
                        text-gray-500
                      `
                  }
                `}
              >
                {role
                  ? `Continue as ${role}`
                  : "Select a role to continue"}

                {role && (
                  <FiArrowRight
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  />
                )}
              </button>

            </div>
          </section>


          {/*RIGHT SECTION*/}
          <section
            className="
              flex
              flex-col
              items-center
              justify-center
              gap-8

              md:gap-10
            "
          >
            <div
              className="
                relative
                w-full
                max-w-xs

                sm:max-w-md

                md:max-w-lg

                transition-transform
                duration-700
                hover:scale-[1.02]
              "
            >

              <div
                className="
                  absolute
                  inset-10
                  rounded-full
                  bg-green-400/20
                  blur-3xl
                "
              />

              <img
                src={rightImage}
                alt="AgriLink ecosystem"
                className="
                  relative
                  h-auto
                  w-full
                  object-contain
                  drop-shadow-2xl
                "
              />

            </div>


          
            <div
              className="
                flex
                w-full
                max-w-md
                items-center
                justify-center
                gap-10

                sm:gap-16
              "
            >

              <div
                className="
                  group
                  flex
                  cursor-default
                  flex-col
                  items-center
                  gap-2
                "
              >
                <span
                  className="
                    flex
                    h-12 w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-green-400
                    text-green-950
                    shadow-lg
                    shadow-green-500/20

                    transition-all
                    duration-300

                    group-hover:-translate-y-1
                    group-hover:scale-110
                    group-hover:bg-green-500
                  "
                >
                  <FaTractor className="text-lg sm:text-xl md:text-2xl" />
                </span>

                <p
                  className="
                    text-sm font-semibold
                    text-gray-700
                    transition-colors duration-300
                    group-hover:text-green-700

                    sm:text-base
                  "
                >
                  Farmers
                </p>
              </div>


              <div
                className="
                  group
                  flex
                  cursor-default
                  flex-col
                  items-center
                  gap-2
                "
              >
                <span
                  className="
                    flex
                    h-12 w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-green-400
                    text-green-950
                    shadow-lg
                    shadow-green-500/20

                    transition-all
                    duration-300

                    group-hover:-translate-y-1
                    group-hover:scale-110
                    group-hover:bg-green-500
                  "
                >
                  <LuShoppingCart className="text-lg sm:text-xl md:text-2xl" />
                </span>

                <p
                  className="
                    text-sm font-semibold
                    text-gray-700
                    transition-colors duration-300
                    group-hover:text-green-700

                    sm:text-base
                  "
                >
                  Buyers
                </p>
              </div>

            </div>

          </section>

        </div>
      </main>
    </div>
  );
};

export default SelectRole;