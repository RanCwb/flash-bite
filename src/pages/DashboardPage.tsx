import React from "react";
import { useAuth } from "../auth/AuthProvider";
import BackgroundOrbs from "../ui/BackgroundOrbs";

export default function DashboardPage() {
  const { firebaseUser, profile, logout } = useAuth();

  return (
    <div className="min-h-screen relative">
      <BackgroundOrbs />

      <header className="sticky top-0 z-20 backdrop-blur-xl bg-bg/60 border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-6 h-[74px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl grid place-items-center bg-gradient-to-br from-violet-600/90 to-cyan-400/60 border border-white/10 shadow-glow">
              ⚡
            </div>
            <div className="font-extrabold tracking-tight">FlashBite</div>
          </div>

          <button className="btn" onClick={logout}>
            Sair
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="glass p-8">
          <h1 className="text-3xl font-extrabold tracking-tight">Dashboard</h1>
          <p className="mt-2 text-white/70">
            Login OK ✅ Agora vamos criar restaurantes/produtos e o fluxo de
            pedidos.
          </p>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="glass p-6">
              <div className="text-white/70 text-sm">Auth</div>
              <div className="mt-2 text-white/90">
                UID: <span className="text-white/70">{firebaseUser?.uid}</span>
              </div>
              <div className="mt-1 text-white/90">
                Email:{" "}
                <span className="text-white/70">{firebaseUser?.email}</span>
              </div>
            </div>

            <div className="glass p-6">
              <div className="text-white/70 text-sm">Perfil (Firestore)</div>
              <div className="mt-2 text-white/90">
                Nome:{" "}
                <span className="text-white/70">{profile?.name ?? "-"}</span>
              </div>
              <div className="mt-1 text-white/90">
                Role:{" "}
                <span className="text-white/70">{profile?.role ?? "-"}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
