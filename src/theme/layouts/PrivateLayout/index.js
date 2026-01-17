import React from "react";
import { Navigate } from "react-router-dom";

import Header from "@/theme/shared/Header";
import Sidebar from "@/theme/shared/Sidebar";
import Main from "@/theme/shared/Main";

import { useAuth } from "@/context/AuthContext";

function PrivateLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/index" />;

  return (
    <>
      <Header />
      <div className="flex">
        <Sidebar />
        <Main />
      </div>
    </>
  );
}

export default PrivateLayout;
