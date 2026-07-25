"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { api, saveToken } from "@/lib/api";
import { Brand } from "./brand";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const register = mode === "register";
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true); setError("");
    const body = register
      ? { name: form.get("name"), email: form.get("email"), password: form.get("password"), businessName: form.get("businessName"), country: form.get("country") }
      : { email: form.get("email"), password: form.get("password") };
    try {
      const session = await api<{ accessToken: string }>(register ? "/auth/register" : "/auth/login", { method: "POST", body: JSON.stringify(body) });
      saveToken(session.accessToken);
      router.push("/dashboard");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Ocorreu um erro.");
    } finally { setLoading(false); }
  }

  const benefits = register
    ? ["Sandbox ativado de imediato", "Sem dados de cartão no seu servidor", "Chaves e ambientes separados"]
    : ["Ledger financeiro de dupla entrada", "Controlo de acessos por função", "Auditoria de todas as operações"];

  return (
    <main className="auth-page">
      <section className="auth-aside">
        <Brand inverted />
        <div><span className="eyebrow"><LockKeyhole size={14} /> Atlas CORE</span><h1>{register ? "Comece a construir o futuro dos pagamentos." : "A sua operação financeira, num único lugar."}</h1><p>{register ? "Crie o ambiente sandbox e integre pagamentos, checkout e ledger com uma API única." : "Monitorize pagamentos, saldos, reservas, taxas, payouts e risco em tempo real."}</p><div className="benefits">{benefits.map(item => <span key={item}><Check /> {item}</span>)}</div></div>
        <small>© 2026 AtlasPAY.World · Pagamentos sem fronteiras.</small>
      </section>
      <section className="auth-main">
        <div className="mobile-brand"><Brand /></div>
        <div className="auth-box">
          <header><span>{register ? "COMEÇAR AGORA" : "BEM-VINDO DE VOLTA"}</span><h2>{register ? "Criar conta" : "Entrar na sua conta"}</h2><p>{register ? "Configure o seu negócio em menos de dois minutos." : "Aceda ao dashboard AtlasPAY.World."}</p></header>
          <form onSubmit={submit}>
            {register && <div className="form-row"><label>Nome completo<div className="input-icon"><UserRound /><input required name="name" placeholder="O seu nome" /></div></label><label>País<select required name="country" defaultValue="PT"><option value="PT">Portugal</option><option value="ES">Espanha</option><option value="BR">Brasil</option><option value="FR">França</option></select></label></div>}
            {register && <label>Nome da empresa<input required name="businessName" placeholder="A sua empresa" /></label>}
            <label>Email profissional<div className="input-icon"><Mail /><input required type="email" name="email" placeholder="nome@empresa.com" /></div></label>
            <label>Palavra-passe<div className="input-icon"><LockKeyhole /><input required minLength={register ? 12 : 1} type={show ? "text" : "password"} name="password" placeholder={register ? "Mínimo 12 caracteres" : "A sua palavra-passe"} /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
            {register ? <label className="checkbox"><input required type="checkbox" /> Aceito os <a href="#">Termos</a> e a <a href="#">Política de Privacidade</a>.</label> : <div className="form-meta"><label className="checkbox"><input type="checkbox" /> Manter sessão</label><a href="#">Recuperar palavra-passe</a></div>}
            {error && <div className="form-error">{error}</div>}
            <button className="button primary submit" disabled={loading}>{loading ? "A processar…" : register ? "Criar conta sandbox" : "Entrar"} <ArrowRight /></button>
          </form>
          <div className="auth-switch">{register ? "Já tem conta?" : "Ainda não tem conta?"} <Link href={register ? "/login" : "/register"}>{register ? "Entrar" : "Criar conta gratuitamente"}</Link></div>
        </div>
      </section>
    </main>
  );
}
