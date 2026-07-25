"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowRight, ArrowUpRight, Bell, BookOpen,
  ChevronDown, CircleDollarSign, Clock3, Code2, CreditCard, FileSearch,
  HelpCircle, LayoutDashboard, LockKeyhole, Menu, MoreHorizontal, Plus,
  Search, Settings, ShieldAlert, Store, Users, WalletCards, Webhook, X, Zap,
} from "lucide-react";
import { api, clearToken, getToken } from "@/lib/api";
import { Brand } from "./brand";

type Payment = { id: string; reference: string; amount: string; currency: string; status: string; customerEmail?: string; createdAt: string };
type Data = { balances: { pending: string; available: string; reserved: string; blocked: string; payoutInTransit: string; recordedFees: string; assetCode: string }; recentPayments: Payment[]; paymentSummary: Array<{ status: string; _count: number; _sum: { amount: string | null } }> };
const now = Date.now();
const demo: Data = {
  balances: { available: "18452080", pending: "284230", reserved: "48200", blocked: "0", payoutInTransit: "542000", recordedFees: "32840", assetCode: "EUR" },
  recentPayments: [
    ["xpi_4df8b1ea9c2f", "order_10482", "124800", "SUCCEEDED", "ana@northstar.pt", now],
    ["xpi_982f0cc302ae", "sub_88120", "8950", "PROCESSING", "ops@frame.io", now - 840000],
    ["xpi_30ae671f0d12", "order_10479", "34200", "SUCCEEDED", "maria@selene.es", now - 2520000],
    ["xpi_a72f57be4193", "order_10475", "12800", "FAILED", "billing@oxford.co", now - 5220000],
    ["xpi_6fbd22f08c7a", "inv_90318", "76400", "SUCCEEDED", "finance@acme.eu", now - 8640000],
  ].map(([id, reference, amount, status, customerEmail, date]) => ({ id: String(id), reference: String(reference), amount: String(amount), currency: "EUR", status: String(status), customerEmail: String(customerEmail), createdAt: new Date(Number(date)).toISOString() })),
  paymentSummary: [{ status: "SUCCEEDED", _count: 1842, _sum: { amount: "24894820" } }, { status: "FAILED", _count: 42, _sum: { amount: "284300" } }],
};
const nav = [
  ["OPERAÇÃO", [[LayoutDashboard, "Visão geral"], [CreditCard, "Pagamentos"], [ArrowDownLeft, "Movimentos"], [ArrowUpRight, "Payouts"], [ShieldAlert, "Disputas"]]],
  ["NEGÓCIO", [[Users, "Clientes"], [Store, "Lojas"], [WalletCards, "Métodos"], [FileSearch, "Relatórios"]]],
  ["DEVELOPERS", [[Code2, "Chaves API"], [Webhook, "Webhooks"], [Activity, "Eventos"], [BookOpen, "Documentação"]]],
] as const;
const money = (value: string, currency = "EUR") => new Intl.NumberFormat("pt-PT", { style: "currency", currency }).format(Number(value) / 100);
const labels: Record<string, string> = { SUCCEEDED: "Concluído", PROCESSING: "Em movimento", FAILED: "Falhado", REQUIRES_CONFIRMATION: "Pendente" };

export function Dashboard() {
  const [data, setData] = useState(demo);
  const [name, setName] = useState("Atlas Demo Store");
  const [isDemo, setIsDemo] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const token = getToken(); if (!token) return;
    const headers = { authorization: `Bearer ${token}` };
    Promise.all([
      api<{ organization: { displayName: string } }>("/merchant/bootstrap", { headers }),
      api<Data>("/merchant/dashboard?currency=EUR", { headers }),
    ]).then(([bootstrap, dashboard]) => { setName(bootstrap.organization.displayName); setData(dashboard); setIsDemo(false); }).catch(() => { clearToken(); setIsDemo(true); });
  }, []);
  const success = useMemo(() => data.paymentSummary.find(item => item.status === "SUCCEEDED"), [data]);
  const total = data.paymentSummary.reduce((sum, item) => sum + item._count, 0);
  const rate = total ? Math.round(((success?._count ?? 0) / total) * 1000) / 10 : 97.8;
  return (
    <div className="dashboard">
      <aside className={open ? "open" : ""}>
        <div className="side-brand"><Brand inverted /><button onClick={() => setOpen(false)}><X /></button></div>
        <div className="workspace"><b>{name.slice(0, 1)}</b><span><strong>{name}</strong><small>Conta principal</small></span><ChevronDown /></div>
        <nav>{nav.map(([section, links]) => <section key={section}><label>{section}</label>{links.map(([Icon, text], index) => <a className={section === "OPERAÇÃO" && index === 0 ? "active" : ""} href="#" key={text}><Icon /> {text}{text === "Disputas" && <b>2</b>}</a>)}</section>)}</nav>
        <div className="side-bottom"><a href="#"><HelpCircle /> Centro de ajuda</a><a href="#"><Settings /> Definições</a><div><i /><span><b>Sistemas operacionais</b><small>Última verificação agora</small></span></div></div>
      </aside>
      <div className="dash-main">
        <header className="dash-top">
          <div><button className="menu" onClick={() => setOpen(true)}><Menu /></button><span className="mode"><b>TEST</b><i>LIVE</i></span>{isDemo && <span className="demo-pill">DEMO</span>}</div>
          <label className="search"><Search /> Pesquisar pagamentos, clientes… <kbd>⌘ K</kbd></label>
          <div className="user"><button><Bell /></button><b>AM</b><span><strong>Atlas Merchant</strong><small>Administrador</small></span><ChevronDown /></div>
        </header>
        <main className="dash-content">
          {isDemo && <div className="demo-banner"><span><Zap /> <b>Modo de demonstração.</b> Entre numa conta para consultar dados reais do Atlas CORE.</span><Link href="/login">Entrar <ArrowRight /></Link></div>}
          <div className="dash-heading"><div><small>VISÃO GERAL</small><h1>Bom dia, Atlas Merchant.</h1><p>Acompanhe a sua operação financeira em tempo real.</p></div><div><button className="date"><Clock3 /> Últimos 30 dias <ChevronDown /></button><button className="button primary small"><Plus /> Criar pagamento</button></div></div>
          <section className="metrics">
            <article className="featured"><header>Saldo disponível <CircleDollarSign /></header><strong>{money(data.balances.available)}</strong><p className="positive"><ArrowUpRight /> 12,8% <span>vs. período anterior</span></p><footer>Pronto para payout <a href="#">Movimentar <ArrowRight /></a></footer></article>
            <article><header>Em movimento <ArrowUpRight /></header><strong>{money(data.balances.payoutInTransit)}</strong><p>3 payouts em processamento</p><div className="progress"><i /></div><small>Previsão: 1–2 dias úteis</small></article>
            <article><header>Pendente <Clock3 /></header><strong>{money(data.balances.pending)}</strong><p>Libertação progressiva</p><div className="split"><span>Hoje <b>€ 840</b></span><span>Amanhã <b>€ 1.340</b></span></div></article>
            <article><header>Reservado / bloqueado <LockKeyhole /></header><strong>{money((BigInt(data.balances.reserved) + BigInt(data.balances.blocked)).toString())}</strong><p className="warning"><ShieldAlert /> 2 movimentos em revisão</p><footer>Auditoria ativa <a href="#">Rever <ArrowRight /></a></footer></article>
          </section>
          <section className="analytics">
            <article className="panel volume"><header><div><small>VOLUME PROCESSADO</small><strong>{money(success?._sum.amount ?? "0")}</strong></div><div className="legend"><span><i /> Volume</span><span><i /> Líquido</span><MoreHorizontal /></div></header><div className="chart"><div><span>€30k</span><span>€20k</span><span>€10k</span><span>€0</span></div><svg viewBox="0 0 700 210" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3568ff" stopOpacity=".28"/><stop offset="1" stopColor="#3568ff" stopOpacity="0"/></linearGradient></defs><path d="M0 175 C60 165,75 110,130 124 S210 150,266 94 S350 80,400 108 S480 127,530 62 S615 73,700 30 L700 210 L0 210Z" fill="url(#g)"/><path d="M0 175 C60 165,75 110,130 124 S210 150,266 94 S350 80,400 108 S480 127,530 62 S615 73,700 30" fill="none" stroke="#3568ff" strokeWidth="3"/><path d="M0 186 C90 166,120 155,170 164 S265 128,320 146 S400 154,455 115 S575 132,700 80" fill="none" stroke="#7c5cff" strokeWidth="2.5" strokeDasharray="7 7"/></svg></div></article>
            <article className="panel performance"><header><div><small>PERFORMANCE</small><strong>Taxa de sucesso</strong></div><MoreHorizontal /></header><div className="donut" style={{ "--rate": `${rate}%` } as React.CSSProperties}><span><strong>{rate}%</strong><small>Aprovados</small></span></div><div className="perf-list"><span><i /> Aprovados <b>{success?._count ?? 1842}</b></span><span><i /> Em processamento <b>18</b></span><span><i /> Falhados <b>42</b></span></div><footer>+1,4% esta semana <a href="#">Ver análise <ArrowRight /></a></footer></article>
          </section>
          <section className="panel payments"><header><div><small>ATIVIDADE RECENTE</small><strong>Últimos pagamentos</strong></div><a href="#">Ver todos <ArrowRight /></a></header><div className="table"><div className="row head"><span>PAGAMENTO</span><span>CLIENTE</span><span>ESTADO</span><span>VALOR</span><span>DATA</span><span /></div>{data.recentPayments.slice(0,5).map(p => <div className="row" key={p.id}><span><i><CreditCard /></i><b>{p.reference}<small>{p.id.slice(0,18)}…</small></b></span><span>{p.customerEmail ?? "Cliente"}</span><span><em className={p.status.toLowerCase()}>{labels[p.status] ?? p.status}</em></span><span><b>{money(p.amount,p.currency)}</b></span><span>há poucos minutos</span><span><MoreHorizontal /></span></div>)}</div></section>
        </main>
      </div>
      {open && <button className="overlay" onClick={() => setOpen(false)} />}
    </div>
  );
}
