import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BackgroundOrbs from "../ui/BackgroundOrbs";
import type { Restaurant } from "../types/models";
import { listenRestaurants } from "../services/restaurants";
import { useAuth } from "../auth/AuthProvider";

export default function RestaurantsListPage() {
  const { logout } = useAuth();

  const [items, setItems] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = listenRestaurants(
      (data) => {
        setItems(data);
        setLoading(false);
      },
      (e) => {
        console.error(e);
        setError(
          "Falha ao carregar restaurantes. Verifique se existe subcoleção restaurants e as Rules."
        );
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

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

          <div className="flex gap-2">
            <Link className="btn" to="/app">
              Dashboard
            </Link>
            <button className="btn" onClick={logout}>
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="glass p-7">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                Restaurantes
              </h1>
              <p className="mt-2 text-white/70">
                Selecione um restaurante para abrir o cardápio.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/70 text-sm">
              🔥 Tempo real (Firestore)
            </span>
          </div>

          {loading ? (
            <div className="mt-6 text-white/70">Carregando…</div>
          ) : error ? (
            <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-100">
              {error}
            </div>
          ) : items.length === 0 ? (
            <div className="mt-6 text-white/70">
              Nenhum restaurante encontrado. Crie docs em <b>restaurants</b>.
            </div>
          ) : (
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((r) => (
                <Link
                  key={r.id}
                  to={`/app/restaurants/${r.id}`}
                  className="glass p-5 hover:bg-white/10 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-lg font-extrabold truncate">
                        {r.name}
                      </div>
                      <div className="mt-1 text-white/70 text-sm line-clamp-2">
                        {r.description || "Sem descrição ainda."}
                      </div>
                    </div>

                    <span
                      className={
                        r.isOpen
                          ? "text-xs px-3 py-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 text-emerald-100"
                          : "text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/70"
                      }
                    >
                      {r.isOpen ? "Aberto" : "Fechado"}
                    </span>
                  </div>

                  <div className="mt-4 text-sm text-white/70">
                    Ver cardápio →
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
