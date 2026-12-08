import React, { useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import LandingPage from "./pages/LandingPage";
import SelectRole from "./pages/SelectRole";
import SignUp from "./pages/SignUp";
import LoginPage from "./pages/LoginPage";
import FarmerHome from "./pages/FarmerHome";
import BuyerHome from "./pages/BuyerHome";

import useAuth from "./hooks/useAuth";

export const serverUrl = "http://localhost:8000";

const App = () => {
  const { userData, isLoading } = useSelector((state) => state.user);

  const { getMe } = useAuth();

  useEffect(() => {
    getMe();
  }, [getMe]);

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <Routes>

      <Route
        path="/auth"
        element={
          userData ? (
            <Navigate
              to={userData.role === "farmer" ? "/farmer" : "/buyer"}
              replace
            />
          ) : (
            <LandingPage />
          )
        }
      />

      {/* Signup */}
      <Route path="/signup" element={userData ? (
            <Navigate
              to={userData.role === "farmer" ? "/farmer" : "/buyer"}
              replace
            />
          ) :  <SignUp />} />

      {/* Login */}
      <Route path="/login" element={userData ? (
            <Navigate
              to={userData.role === "farmer" ? "/farmer" : "/buyer"}
              replace
            />
          ) :<LoginPage />} />

      {/* Role selection */}
      <Route path="/:action/select-role" element={userData ? (
            <Navigate
              to={userData.role === "farmer" ? "/farmer" : "/buyer"}
              replace
            />
          ) : <SelectRole />} />


      {/* Farmer */}
      <Route
        path="/farmer"
        element={
          userData?.role === "farmer" ? (
            <FarmerHome />
          ) : (
            <Navigate to="/auth" replace />
          )
        }
      />

      {/* Buyer */}
      <Route
        path="/buyer"
        element={
          userData?.role === "buyer" ? (
            <BuyerHome />
          ) : (
            <Navigate to="/auth" replace />
          )
        }
      />

      <Route
        path="/"
        element={
          userData ? (
            <Navigate
              to={userData.role === "farmer" ? "/farmer" : "/buyer"}
              replace
            />
          ) : (
            <Navigate to="/auth" replace />
          )
        }
      />

      <Route
        path="*"
        element={
          userData ? (
            <Navigate
              to={userData.role === "farmer" ? "/farmer" : "/buyer"}
              replace
            />
          ) : (
            <Navigate to="/auth" replace />
          )
        }
      />
    </Routes>
  );
};

export default App;
