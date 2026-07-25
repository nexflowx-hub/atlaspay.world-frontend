import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  Check,
  ChevronRight,
  Code2,
  CreditCard,
  Globe2,
  LockKeyhole,
  Network,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Brand } from "@/components/brand";

const capabilities = [
  [Network, "Atlas CORE", "Orquestração inteligente por custo, região, performance e risco."],
  [Blocks, "Components", "Elementos seguros para pagamentos dentro do seu produto."],
  [CreditCard, "Hosted Checkout", "Uma página de pagamento responsiva e pronta para converter."],
  [ShieldCheck, "Ledger financeiro", "Saldos pendentes, disponíveis, reservados e bloqueados."],
] as const;

export default function Home() {
  return (
    <main>
      <section className="hero">
        <header className="site-header container">
          <Brand inverted />
          <nav><a href="#product">Produto</a><a href="#developers">Developers</a><a href="#security">Segurança</a><a href="#company">Empresa</a></nav>
          <div><Link href="/login">Entrar</Link><Link href="/register" className="button light small">Criar conta</Link></div>
        </header>
        <div className="hero-grid container">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={14} /> Uma nova infraestrutura financeira</span>
            <h1>Pagamentos globais.<br /><em>Um único core financeiro.</em></h1>
            <p>Aceite, encaminhe, concilie e movimente dinheiro com uma API construída para múltiplos mercados, métodos e adquirentes.</p>
            <div className="hero-actions"><Link href="/register" className="button primary">Começar agora <ArrowRight size={17} /></Link><a href="#developers" className="button ghost"><Code2 size={17} /> Explorar a API</a></div>
            <div className="trust"><span><Check /> Sandbox imediato</span><span><Check /> Sem compromisso</span><span><Check /> API-first</span></div>
          </div>
          <div className="core-card">
            <div className="core-top"><span><i /> LIVE ROUTING</span><code>req_8f91c2</code></div>
            <div className="payment-source"><CreditCard /><div><b>Pagamento recebido</b><small>€ 1.248,00 · EUR</small></div></div>
            <div className="connector" />
            <div className="core-node"><span><Zap fill="currentColor" /></span><b>Atlas CORE</b><small>Smart routing engine</small></div>
            <div className="route-grid">
              <article className="selected"><i>A</i><div><b>Adquirente Europa</b><small>99,98% uptime · 420ms</small></div><em>SELECIONADO</em></article>
              <article><i>B</i><div><b>Adquirente Global</b><small>98,71% uptime · 610ms</small></div><em>STANDBY</em></article>
            </div>
            <div className="core-stats"><span>LATÊNCIA <b>420 ms</b></span><span>RISCO <b>BAIXO</b></span><span>ESTADO <b>APROVADO</b></span></div>
          </div>
        </div>
      </section>

      <section className="method-strip"><div className="container"><span>Um contrato para métodos locais e globais</span><b>VISA</b><b>mastercard.</b><b>MB WAY</b><b>MULTIBANCO</b><b>Bizum</b><b>PIX</b></div></section>

      <section className="section container" id="product">
        <div className="section-title"><span className="eyebrow blue"><Globe2 size={14} /> Infraestrutura sem fronteiras</span><h2>Mais controlo sobre cada movimento.</h2><p>Do primeiro pagamento ao payout final, uma plataforma para equipas financeiras, operacionais e técnicas.</p></div>
        <div className="capability-grid">
          {capabilities.map(([Icon, title, text]) => <article key={title}><span><Icon /></span><h3>{title}</h3><p>{text}</p><a href="#developers">Saber mais <ChevronRight size={15} /></a></article>)}
        </div>
      </section>

      <section className="developer" id="developers"><div className="container developer-grid">
        <div><span className="eyebrow"><Code2 size={14} /> Feito para developers</span><h2>Uma integração simples.<br />Uma base poderosa.</h2><p>APIs previsíveis, idempotência nativa, webhooks e ambientes TEST/LIVE separados para passar do primeiro request à produção com segurança.</p><Link href="/register">Abrir o sandbox <ArrowRight size={16} /></Link></div>
        <div className="code-window"><div><i /><i /><i /><span>payment-intent.ts</span></div><pre>{`const payment = await atlaspay.paymentIntents.create({
  amount: 124800,
  currency: "EUR",
  reference: "order_2048",
  paymentMethodType: "CARD",
  confirm: true
}, { idempotencyKey: "order_2048" });

// payment.status → "SUCCEEDED"`}</pre></div>
      </div></section>

      <section className="security" id="security"><div className="container"><span><LockKeyhole /></span><div><small>SEGURANÇA POR DESIGN</small><h2>O frontend nunca decide sobre dinheiro.</h2><p>O Atlas CORE é a fonte autoritativa para estados, saldos, movimentos, permissões e auditoria.</p></div><Link href="/register" className="button light">Criar conta <ArrowRight size={16} /></Link></div></section>
      <footer id="company"><div className="container footer-grid"><div><Brand inverted /><p>Infraestrutura global de pagamentos e tesouraria.</p></div><div><b>Produto</b><a href="#product">Atlas CORE</a><a href="#developers">Developers</a></div><div><b>Empresa</b><a href="#">Sobre</a><a href="#">Contacto</a></div><div><b>Legal</b><a href="#">Privacidade</a><a href="#">Termos</a></div></div><div className="container copyright">© 2026 AtlasPAY.World. Todos os direitos reservados.</div></footer>
    </main>
  );
}
