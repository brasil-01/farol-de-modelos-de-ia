import {
  Anchor,
  ArrowRight,
  ChevronDown,
  Compass,
  ExternalLink,
  Github,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import type { ReactNode } from "react";

export function Logo() {
  return (
    <a href="/" className="brand" aria-label="Farol de Modelos de IA — início">
      <span className="brand-icon">
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M20 7l-4 5h8l-4-5zM16 15h8l2 15H14l2-15zM12 32h16"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M7 16h5M28 16h5"
            stroke="#ffc66e"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span>
        farol<span className="brand-dot">.</span>
        <small>DE MODELOS DE IA</small>
      </span>
    </a>
  );
}
export function Header() {
  return (
    <header className="topbar">
      <div className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="/#explorar">Explorar modelos</a>
          <a href="/#geracao">Geração</a>
          <a href="/ranking">Ranking</a>
          <a href="/comparacoes">Comparações</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/#sobre">Sobre o Farol</a>
        </nav>
        <a className="header-cta" href="/#explorar">
          <Compass size={16} /> Explorar modelos <ArrowRight size={15} />
        </a>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer id="sobre" className="footer">
      <div className="wrap footer-content">
        <div>
          <Logo />
          <p>Mais clareza para escolher sua próxima IA.</p>
        </div>
        <div>
          <strong>Explore</strong>
          <a href="/#explorar">Catálogo de modelos</a>
          <a href="/#geracao">Geração (imagem/vídeo/áudio)</a>
          <a href="/ranking">Ranking UGI</a>
          <a href="/comparacoes">Comparações</a>
          <a href="/dashboard">Dashboard</a>
        </div>
        <div>
          <strong>Sobre o projeto</strong>
          <a href="/#como-funciona">Como funciona</a>
          <a href="/#metodologia">Fontes e metodologia</a>
        </div>
        <div className="footer-note">
          <ShieldCheck size={18} />
          <span>
            Curadoria independente.
            <br />
            Confira sempre as fontes originais.
          </span>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 Farol de Modelos de IA</span>
        <span>Feito para explorar com mais autonomia. ✦</span>
      </div>
    </footer>
  );
}
export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
