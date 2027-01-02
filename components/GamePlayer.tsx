"use client";

import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useState } from "react";

import type { Game } from "@/lib/games";
import { useUser } from "@/lib/session";

const POINTS_PER_LEVEL = 2500;

export default function GamePlayer({ game }: { game: Game }) {
  const user = useUser();
  const titleId = useId();
  const [score, setScore] = useState(0);
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);
  const [saved, setSaved] = useState(false);
  const [initials, setInitials] = useState<string | null>(null);
  // La sesión solo se conoce en el cliente: hasta que se escriba algo, manda ella.
  const name = initials ?? user?.name ?? "INVITADO";
  const lives = 3;
  const level = 1 + Math.floor(score / POINTS_PER_LEVEL);

  // Puntuación simulada: sube sola hasta pausar o terminar.
  useEffect(() => {
    if (paused || over) return;
    const timer = setInterval(() => {
      const points = Math.floor(10 + Math.random() * 90);
      setScore((current) => current + points);
    }, 220);
    return () => clearInterval(timer);
  }, [paused, over]);

  function restart() {
    setScore(0);
    setPaused(false);
    setOver(false);
    setSaved(false);
  }

  // Con cacheComponents la pantalla se oculta en lugar de desmontarse: al salir
  // se reinicia para que volver a entrar empiece una partida nueva.
  useLayoutEffect(
    () => () => {
      restart();
      setInitials(null);
    },
    [],
  );

  return (
    <div className="av-player fade-in">
      <div className="player-hud">
        <div className="flex flex-wrap gap-6">
          <div className="hud-stat">
            <div className="l">Jugador</div>
            <div className="v text-ink">{name}</div>
          </div>
          <div className="hud-stat">
            <div className="l">Puntuación</div>
            <div className="v">{score.toLocaleString("es-ES")}</div>
          </div>
          <div className="hud-stat lives">
            <div className="l">Vidas</div>
            <div className="v">{"♥ ".repeat(lives).trim() || "—"}</div>
          </div>
          <div className="hud-stat level">
            <div className="l">Nivel</div>
            <div className="v">{String(level).padStart(2, "0")}</div>
          </div>
        </div>
        <div className="hud-actions">
          <button type="button" className="btn yellow" onClick={() => setPaused((p) => !p)}>
            {paused ? "REANUDAR" : "PAUSA"}
          </button>
          <button type="button" className="btn magenta" onClick={() => setOver(true)}>
            FIN
          </button>
          <Link href={`/games/${game.id}`} className="btn ghost">
            SALIR
          </Link>
        </div>
      </div>

      <div className="crt">
        <div className="crt-screen">
          <div className="game-arena">
            <div className="grid-floor" />
            <div className="enemy e1" />
            <div className="enemy e2" />
            <div className="enemy e3" />
            <div className="player-ship" />
          </div>
          {paused && (
            <div className="crt-content z-5 bg-black/60">
              <div>
                <div className="pixel neon-yellow text-[22px]">EN PAUSA</div>
                <div className="mono mt-2.5 text-[11px] tracking-[0.16em] text-ink-dim">
                  PULSA REANUDAR PARA CONTINUAR
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="crt-bottom">
          <span className="led">SEÑAL OK</span>
          <span>{game.title} · CRT-83 · 60 HZ</span>
          <span>CARGA · 1MB</span>
        </div>
      </div>

      {over && (
        <div className="modal-bd">
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <h2 id={titleId}>FIN DEL JUEGO</h2>
            <div className="final-label">PUNTUACIÓN FINAL</div>
            <div className="final">{score.toLocaleString("es-ES")}</div>
            {saved ? (
              <div className="toast-saved">▸ PUNTUACIÓN GUARDADA_</div>
            ) : (
              <div className="input-row max-[480px]:flex-col">
                <input
                  // En columna, flex: 1 aplastaría la altura del campo.
                  className="max-[480px]:flex-none"
                  value={name}
                  onChange={(e) => setInitials(e.target.value.toUpperCase().slice(0, 10))}
                  placeholder="TUS INICIALES"
                  aria-label="Tus iniciales"
                />
                {/* Solo confirmación visual: las puntuaciones no se guardan. */}
                <button type="button" className="btn yellow" onClick={() => setSaved(true)}>
                  GUARDAR PUNTUACIÓN
                </button>
              </div>
            )}
            <div className="actions">
              <button type="button" className="btn" onClick={restart}>
                JUGAR DE NUEVO
              </button>
              <Link href="/games" className="btn magenta">
                VOLVER AL VAULT
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
