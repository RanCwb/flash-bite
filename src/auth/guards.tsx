import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthProvider";

function FullscreenLoader() {
  return (
    <div className="min-h-screen grid place-items-center px-6">
      <div className="glass w-full max-w-md p-6 text-center">
        <div className="text-2xl font-extrabold">FlashBite</div>
        <div className="mt-2 text-white/70">Carregando…</div>
      </div>
    </div>
  );
}

export function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { firebaseUser, loading } = useAuth();
  const location = useLocation();

  if (loading) return <FullscreenLoader />;
  if (!firebaseUser)
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  return <>{children}</>;
}

export function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { firebaseUser, loading } = useAuth();

  if (loading) return <FullscreenLoader />;
  if (firebaseUser) return <Navigate to="/app/restaurants" replace />;

  return <>{children}</>;
}
