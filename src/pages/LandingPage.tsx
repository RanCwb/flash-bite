import React from "react";
import { Link } from "react-router-dom";
import BackgroundOrbs from "../ui/BackgroundOrbs";

export default function LandingPage() {
  return (
    <div className="min-h-screen relative">
      <BackgroundOrbs />

      <header className="sticky top-0 z-20 backdrop-blur-xl bg-bg/60 border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-6 h-[74px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl grid place-items-center bg-gradient-to-br from-violet-600/90 to-cyan-400/60 border border-white/10 shadow-glow">
              ⚡
            </div>
            <div className="font-extrabold tracking-tight">FlashBite</div>
          </Link>

          <div className="flex gap-3">
            <Link className="btn" to="/login">
              Entrar
            </Link>
            <Link className="btn btn-primary" to="/register">
              Criar conta
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="glass p-8">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Seu{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
              mini iFood
            </span>{" "}
            pronto pra crescer.
          </h1>
          <p className="mt-3 text-white/70 leading-relaxed max-w-2xl">
            Agora vamos ligar Auth + Firestore. Depois vem restaurantes,
            produtos, carrinho e pedidos.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn btn-primary" to="/register">
              Começar agora
            </Link>
            <Link className="btn" to="/login">
              Já tenho conta
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
