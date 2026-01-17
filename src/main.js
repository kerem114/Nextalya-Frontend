// src/main.js
import React, { Suspense } from "react";
import { createRoot } from "react-dom/client";
import { ToastContainer } from "react-toastify";
import { RouterProvider } from "react-router-dom";

import PageLoader from "@/components/PageLoader";
import { AuthProvider } from "@/context/AuthContext";
import { router } from "@/router";

// Global Styles
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@/assets/css/style.css";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <Suspense fallback={<PageLoader />}>
      <RouterProvider router={router} />
    </Suspense>
    <ToastContainer theme="colored" icon={true} autoClose={2000} />
  </AuthProvider>
);
