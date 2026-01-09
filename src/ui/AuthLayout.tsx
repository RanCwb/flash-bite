import React from "react";
import { Link } from "react-router-dom";
import BackgroundOrbs from "./BackgroundOrbs";

export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen relative">
      <BackgroundOrbs />

      <header className="sticky top-0 z-20 backdrop-blur-xl bg-bg/60 border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-6 h-[74px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl grid place-items-center bg-gradient-to-br from-violet-600/90 to-cyan-400/60 border border-white/10 shadow-glow">
              ⚡
            </div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight">FlashBite</div>
              <div className="text-xs text-white/60">mini iFood</div>
            </div>
          </Link>

          <Link to="/" className="link text-sm">
            Voltar para a landing
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-10 grid lg:grid-cols-2 gap-8 items-start">
        <div className="rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,.45)] p-7 lg:p-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/70 text-sm">
            ⚡ Rápido • Seguro • Responsivo
          </div>

          <h1 className="mt-4 text-3xl lg:text-4xl font-extrabold tracking-tight">
            {title}
          </h1>
          <p className="mt-2 text-white/70 leading-relaxed">{subtitle}</p>

          <div className="mt-6">{children}</div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,.45)] p-7 lg:p-8">
          <div className="text-white/70 text-sm">Dica</div>
          <div className="mt-2 text-xl font-extrabold tracking-tight">
            Depois do login, vamos criar:
          </div>

          <ul className="mt-4 space-y-3 text-white/70">
            <li className="flex gap-3">
              <span>🧾</span>
              <span>
                Collection <b className="text-white/90">users</b> automática
                (users/{`{uid}`})
              </span>
            </li>
            <li className="flex gap-3">
              <span>🏪</span>
              <span>Admin do restaurante (role RESTAURANT_ADMIN)</span>
            </li>
            <li className="flex gap-3">
              <span>🛒</span>
              <span>Carrinho + pedidos em tempo real</span>
            </li>
          </ul>

          <div className="mt-6 p-4 rounded-2xl border border-white/10 bg-white/5">
            <div className="text-sm text-white/70">Segurança</div>
            <div className="mt-1 text-white/80">
              Depois que o Auth estiver ok, a gente fecha as Security Rules.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
