import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import DashboardPage from "../pages/DashboardPage";
import LoginPage from "../auth/LoginPage";
import RegisterPage from "../auth/RegisterPage";
import { PrivateRoute, PublicOnlyRoute } from "../auth/guards";
import RestaurantsListPage from "../pages/RestaurantsListPage";
import RestaurantProductsPage from "../pages/RestaurantProductsPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/app/restaurants"
        element={
          <PrivateRoute>
            <RestaurantsListPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/app/restaurants/:restaurantId"
        element={
          <PrivateRoute>
            <RestaurantProductsPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/app"
        element={
          <PrivateRoute>
            <DashboardPage />
          </PrivateRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
