import React from "react";
import { Outlet, Navigate } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";
import useDocumentTitle from "@/hooks/useDocumentTitle";

function AuthLayout() {
  useDocumentTitle();

  const { isAuthenticated } = useAuth();

  console.log("AuthLayout", isAuthenticated);

  if (isAuthenticated) return <Navigate to="/dashboard" />;

  return (
    <div>
      <Outlet />
    </div>
  );
}

export default AuthLayout;
