"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

import type { Game } from "@/lib/games";

const BUTTON_COLOR: Record<Game["color"], string> = {
  cyan: "",
  green: "",
  magenta: "magenta",
  yellow: "yellow",
};

function tilt(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `translateY(-6px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg)`;
}

function resetTilt(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = "";
}

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link
      href={`/games/${game.id}`}
      className="card"
      onMouseMove={tilt}
      onMouseLeave={resetTilt}
      // Con cacheComponents la biblioteca se conserva al navegar: sin esto la tarjeta vuelve inclinada.
      onClick={resetTilt}
    >
      <div className="cover">
        <div className={`cover-bg ${game.cover}`} />
        <div className="label">{game.cat}</div>
      </div>
      <div className="meta">
        <div className="title">{game.title}</div>
        <div className="desc">{game.short}</div>
        <div className="row">
          <div className="score-badge">
            <span>MEJOR PUNTUACIÓN</span>
            <b>{game.best.toLocaleString("es-ES")}</b>
          </div>
          {/* Solo visual: la tarjeta entera es el enlace. */}
          <span className={`btn ${BUTTON_COLOR[game.color]}`}>JUGAR</span>
        </div>
      </div>
    </Link>
  );
}
