import React, { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { toast } from "sonner";
import Cookies from "js-cookie";

const ProtectedRoute = () => {
  const isAuth = Cookies.get("loginData");

  useEffect(() => {
    if (!isAuth) {
      toast.error("Please login to access");
    }
  }, [isAuth]);
  return isAuth ? <Outlet /> : <Navigate to="/" />;
};

export default ProtectedRoute;
