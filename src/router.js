import React from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts
const AuthLayout = React.lazy(() => import("@/theme/layouts/AuthLayout"));
const PrivateLayout = React.lazy(() => import("@/theme/layouts/PrivateLayout"));

// Pages
const Index = React.lazy(() => import("@/theme/pages/Index"));
const Login = React.lazy(() => import("@/theme/pages/Login"));
const Register = React.lazy(() => import("@/theme/pages/Register"));
const ResetPassword = React.lazy(() => import("@/theme/pages/ResetPassword"));
const Dashboard = React.lazy(() => import("@/theme/pages/Dashboard"));
const NotFound = React.lazy(() => import("@/theme/pages/NotFound"));

const routes = [
  {
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Index />,
        handle: { title: "Anasayfa" },
      },
      {
        path: "index",
        element: <Index />,
        handle: { title: "Anasayfa" },
      },
      {
        path: "login",
        element: <Login />,
        handle: { title: "Giriş Yap" },
      },
      {
        path: "register",
        element: <Register />,
        handle: { title: "Kayıt Ol" },
      },
      {
        path: "reset-password",
        element: <ResetPassword />,
        handle: { title: "Şifremi Unuttum" },
      },
    ],
  },
  {
    element: <PrivateLayout />,
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export const router = createBrowserRouter(routes);
