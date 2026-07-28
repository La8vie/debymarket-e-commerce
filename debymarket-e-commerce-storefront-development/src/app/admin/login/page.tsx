"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError("Mot de passe incorrect");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-blue-50 p-4">
      <form onSubmit={submit} className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h1 className="font-display text-2xl font-semibold mb-2">Admin Debymarket</h1>
        <p className="text-sm text-gray-600 mb-6">Connectez-vous pour accéder au tableau de bord.</p>
        <label className="block mb-4">
          <span className="text-sm font-medium">Mot de passe</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
            placeholder="••••••••"
          />
        </label>
        {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
        <button
          type="submit"
          className="w-full rounded-lg bg-gradient-to-r from-emerald-600 to-blue-600 text-white py-2.5 font-semibold hover:from-emerald-700 hover:to-blue-700 transition"
        >
          Se connecter
        </button>
        <p className="text-xs text-gray-500 mt-4 text-center">
          Mot de passe par défaut : <code className="bg-gray-100 px-1 rounded">admin123</code>
        </p>
      </form>
    </div>
  );
}
