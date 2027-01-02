"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";

import { clearUser, useUser } from "@/lib/session";

// En rutas con parámetros desconocidos al compilar, usePathname suspende:
// mientras tanto se pinta la barra sin ningún enlace activo.
export default function Nav() {
  return (
    <Suspense fallback={<NavBar pathname={null} />}>
      <CurrentNavBar />
    </Suspense>
  );
}

function CurrentNavBar() {
  return <NavBar pathname={usePathname()} />;
}

function NavBar({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const user = useUser();
  const close = () => setOpen(false);

  // Detalle y reproductor cuentan como parte de la biblioteca.
  const homeClass = pathname === "/" ? "active" : "";
  const libraryClass = pathname === "/games" || pathname?.startsWith("/games/") ? "active" : "";
  const hallClass = pathname === "/hall-of-fame" ? "active" : "";
  const aboutClass = pathname === "/about" ? "active" : "";
  const authClass = pathname === "/auth" ? "active" : "";

  return (
    <>
      <nav className="av-nav">
        <Link href="/" className="logo" onClick={close}>
          <div className="logo-mark" />
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>
        <div className="links">
          <Link href="/" className={homeClass}>
            Inicio
          </Link>
          <Link href="/games" className={libraryClass}>
            Biblioteca
          </Link>
          <Link href="/hall-of-fame" className={hallClass}>
            Salón de la Fama
          </Link>
          <Link href="/about" className={aboutClass}>
            Acerca de
          </Link>
        </div>
        <div className="spacer" />
        <div className="coin-counter">
          <span className="coin" />
          <span>CRÉDITOS · 03</span>
        </div>
        {user ? (
          <button type="button" className="btn ghost auth-btn" onClick={clearUser}>
            {user.name} ▾
          </button>
        ) : (
          <Link href="/auth" className="btn auth-btn" onClick={close}>
            Iniciar Sesión
          </Link>
        )}
        <button
          type="button"
          className="btn ghost hamburger"
          onClick={() => setOpen(true)}
          aria-label="Menú"
          aria-expanded={open}
        >
          ≡
        </button>
      </nav>

      <div className={`av-mobile-backdrop${open ? " open" : ""}`} onClick={close} />
      {/* inert: con el menú cerrado sus enlaces no reciben el foco del teclado */}
      <aside className={`av-mobile-panel${open ? " open" : ""}`} inert={!open}>
        <div className="pixel neon-cyan mb-4 text-[11px]">MENÚ</div>
        <Link href="/" className={homeClass} onClick={close}>
          Inicio
        </Link>
        <Link href="/games" className={libraryClass} onClick={close}>
          Biblioteca
        </Link>
        <Link href="/hall-of-fame" className={hallClass} onClick={close}>
          Salón de la Fama
        </Link>
        <Link href="/about" className={aboutClass} onClick={close}>
          Acerca de
        </Link>
        <Link href="/auth" className={authClass} onClick={close}>
          {user ? "Cuenta" : "Iniciar Sesión"}
        </Link>
        <div className="flex-1" />
        <div className="pixel text-[9px] tracking-[0.16em] text-ink-faint">CRÉDITOS · 03</div>
      </aside>
    </>
  );
}
