import React, { useState } from "react";
import AuthLayout from "../ui/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useAuth } from "./AuthProvider";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { ensureUserProfile } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(cred.user, { displayName: name });

      await ensureUserProfile({
        uid: cred.user.uid,
        name,
        email,
      });

      navigate("/app", { replace: true });
    } catch (err: any) {
      const code = err?.code ?? "";
      if (code === "auth/email-already-in-use")
        setError("Esse email já está em uso.");
      else if (code === "auth/invalid-email") setError("Email inválido.");
      else if (code === "auth/weak-password")
        setError("Senha fraca. Use pelo menos 6 caracteres.");
      else setError("Falha ao criar conta. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Criar conta"
      subtitle="Crie sua conta para começar. Depois, vamos definir roles e criar seu restaurante/admin."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Nome</label>
          <input
            className="input mt-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            required
          />
        </div>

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
            placeholder="mínimo 6 caracteres"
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
          {loading ? "Criando..." : "Criar conta"}
        </button>

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-white/70">Já tem conta?</span>
          <Link className="link" to="/login">
            Entrar
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
