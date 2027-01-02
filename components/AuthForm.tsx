"use client";

import { useRouter } from "next/navigation";
import { useId, useLayoutEffect, useState, type SubmitEvent } from "react";

import { clearUser, saveUser } from "@/lib/session";

type Tab = "in" | "up";

export default function AuthForm() {
  const router = useRouter();
  const id = useId();
  const [tab, setTab] = useState<Tab>("in");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [email, setEmail] = useState("");

  // Con cacheComponents la pantalla se conserva oculta: se vacía al salir.
  useLayoutEffect(
    () => () => {
      setTab("in");
      setUser("");
      setPass("");
      setEmail("");
    },
    [],
  );

  // Sesión ficticia: no se comprueba ninguna credencial.
  function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    saveUser({ name: (user || "PLAYER1").toUpperCase().slice(0, 10) });
    router.push("/games");
  }

  function playAsGuest() {
    clearUser();
    router.push("/games");
  }

  return (
    <div className="av-auth-wrap fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <div className="mark" />
          <h2 className="neon-cyan">ARCADE VAULT</h2>
          <div className="mono mt-1.5 text-[11px] tracking-[0.16em] text-ink-faint">
            ACCESO AL SISTEMA · v2.6
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={tab === "in" ? "on" : ""}
            aria-pressed={tab === "in"}
            onClick={() => setTab("in")}
          >
            INICIAR SESIÓN
          </button>
          <button
            type="button"
            className={tab === "up" ? "on" : ""}
            aria-pressed={tab === "up"}
            onClick={() => setTab("up")}
          >
            CREAR CUENTA
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor={`${id}-user`}>Usuario</label>
            <input
              id={`${id}-user`}
              value={user}
              onChange={(e) => setUser(e.target.value)}
              placeholder="px_kai"
            />
          </div>
          {tab === "up" && (
            <div className="field slide-in">
              <label htmlFor={`${id}-email`}>Correo electrónico</label>
              <input
                id={`${id}-email`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jugador@vault.gg"
              />
            </div>
          )}
          <div className="field">
            <label htmlFor={`${id}-pass`}>Contraseña</label>
            <input
              id={`${id}-pass`}
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button className="btn lg mt-2 w-full" type="submit">
            {tab === "in" ? "ENTRAR AL VAULT" : "CREAR Y JUGAR"}
          </button>
        </form>

        <button type="button" className="btn ghost mt-2.5 w-full" onClick={playAsGuest}>
          JUGAR COMO INVITADO
        </button>

        <div className="auth-divider">O CONTINÚA CON</div>
        <div className="social">
          <button type="button" className="btn ghost">
            ◆ GOOGLE
          </button>
          <button type="button" className="btn ghost">
            ▣ GITHUB
          </button>
        </div>

        <div className="mt-4.5 text-center text-[11px] tracking-widest text-ink-faint">
          AL ENTRAR ACEPTAS LOS TÉRMINOS DEL SALÓN ARCADE
        </div>
      </div>
    </div>
  );
}
