import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BackgroundOrbs from "../ui/BackgroundOrbs";
import type { Product } from "../types/models";
import { listenRestaurantProducts } from "../services/products";
import { formatBRL } from "../utils/money";

export default function RestaurantProductsPage() {
  const { restaurantId } = useParams<{ restaurantId: string }>();

  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!restaurantId) return;

    const unsub = listenRestaurantProducts(
      restaurantId,
      (data) => {
        setItems(data);
        setLoading(false);
      },
      (e) => {
        console.error(e);
        setError(
          "Falha ao carregar produtos. Verifique se existe subcoleção products e as Rules."
        );
        setLoading(false);
      }
    );

    return () => unsub();
  }, [restaurantId]);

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
            <Link className="btn" to="/app/restaurants">
              ← Restaurantes
            </Link>
            <Link className="btn" to="/app">
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="glass p-7">
          <h1 className="text-3xl font-extrabold tracking-tight">Cardápio</h1>
          <p className="mt-2 text-white/70">
            Restaurante: <span className="text-white/90">{restaurantId}</span>
          </p>

          {loading ? (
            <div className="mt-6 text-white/70">Carregando…</div>
          ) : error ? (
            <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-100">
              {error}
            </div>
          ) : items.length === 0 ? (
            <div className="mt-6 text-white/70">
              Nenhum produto ativo encontrado. Crie docs em{" "}
              <b>restaurants/{restaurantId}/products</b> com{" "}
              <b>isActive: true</b>.
            </div>
          ) : (
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((p) => (
                <div key={p.id} className="glass p-5">
                  <div className="text-lg font-extrabold">{p.name}</div>
                  <div className="mt-1 text-white/70 text-sm">
                    {p.description || "Sem descrição."}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="text-white/90 font-extrabold">
                      {formatBRL(p.price)}
                    </div>

                    <button className="btn btn-primary" type="button">
                      + Adicionar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
