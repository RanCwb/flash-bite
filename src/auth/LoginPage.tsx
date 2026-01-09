import React, { useState } from "react";
import AuthLayout from "../ui/AuthLayout";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useAuth } from "./AuthProvider";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation() as any;
  const from = location?.state?.from ?? "/app";

  const { ensureUserProfile } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const user = cred.user;

      await ensureUserProfile({
        uid: user.uid,
        name: user.displayName ?? "Usuário",
        email: user.email ?? email,
      });

      navigate(from ?? "/app/restaurants", { replace: true });
    } catch (err: any) {
      console.log("LOGIN ERROR CODE:", err?.code);
      console.log("LOGIN ERROR MESSAGE:", err?.message);
      console.log("FULL ERROR:", err);

      const code = err?.code ?? "";
      if (code === "auth/invalid-credential")
        setError("Email ou senha inválidos.");
      else if (code === "auth/user-not-found")
        setError("Usuário não encontrado.");
      else if (code === "auth/wrong-password") setError("Senha incorreta.");
      else setError(`Falha ao entrar: ${code}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Entrar"
      subtitle="Acesse sua conta para continuar. Em seguida, vamos montar o painel e o fluxo de pedidos."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Email</label>
          <input
            className="input mt-2"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@exemplo.com"
            required
          />
        </div>

        <div>
          <label className="label">Senha</label>
          <input
            className="input mt-2"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-100">
            {error}
          </div>
        ) : null}

        <button
          className="btn btn-primary w-full"
          type="submit"
          disabled={loading}
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-white/70">Não tem conta?</span>
          <Link className="link" to="/register">
            Criar conta
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
