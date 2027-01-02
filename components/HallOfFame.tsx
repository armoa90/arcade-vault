"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";

import { GAMES } from "@/lib/games";
import { seededScores, type ScoreRow } from "@/lib/scores";
import { useUser } from "@/lib/session";

const TOP = ["top1", "top2", "top3"];

function PodiumSlot({ row, medal }: { row: ScoreRow; medal: "silver" | "bronze" }) {
  return (
    <div className={`podium-slot ${medal}`}>
      <div className="rank-num">{String(row.rank).padStart(2, "0")}</div>
      <div className="name">{row.name}</div>
      <div className="score">{row.score.toLocaleString("es-ES")}</div>
      <div className="date">{row.date}</div>
    </div>
  );
}

export default function HallOfFame() {
  const user = useUser();
  const [tab, setTab] = useState(GAMES[0].id);

  // Con cacheComponents la pantalla se conserva oculta: al volver empieza en la primera pestaña.
  useLayoutEffect(() => () => setTab(GAMES[0].id), []);

  const game = GAMES.find((g) => g.id === tab) ?? GAMES[0];
  const rows = seededScores(tab.length * 23 + 7, 12);
  const [first, second, third] = rows;

  // Marca ficticia del usuario, con la misma fórmula que la plantilla.
  const yourRank = 8 + (tab.length % 4);
  const yourScore = rows[5].score - 2400 || 9999;

  return (
    <div className="av-hall fade-in">
      <div className="hall-head">
        <h1>SALÓN DE LA FAMA</h1>
        <p className="pixel text-[10px]">LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA</p>
      </div>

      <div className="hall-tabs">
        {GAMES.map((g) => (
          <button
            key={g.id}
            type="button"
            className={`chip${tab === g.id ? " active" : ""}`}
            aria-pressed={tab === g.id}
            onClick={() => setTab(g.id)}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="podium">
        <PodiumSlot row={second} medal="silver" />
        <div className="podium-slot gold">
          <div className="pixel text-[9px] tracking-[0.18em] text-gold">CAMPEÓN</div>
          <div className="rank-num mt-1 text-[36px]">01</div>
          <div className="name">{first.name}</div>
          <div className="score text-[20px]">{first.score.toLocaleString("es-ES")}</div>
          <div className="date">{first.date}</div>
        </div>
        <PodiumSlot row={third} medal="bronze" />
      </div>

      <div className="hall-table">
        <div className="th">
          <div>RANGO</div>
          <div>JUGADOR</div>
          <div>PUNTUACIÓN</div>
          <div>FECHA</div>
        </div>
        {rows.map((r, i) => (
          <div
            key={r.name}
            className={`tr ${TOP[i] ?? ""}`}
            // Retardo calculado por fila: no se puede expresar con una clase fija.
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="rk">#{String(r.rank).padStart(2, "0")}</div>
            <div className="pl">{r.name}</div>
            <div className="sc">{r.score.toLocaleString("es-ES")}</div>
            <div className="dt">{r.date}</div>
          </div>
        ))}
        {user && (
          <>
            <div className="tr you-label">▸ TU MEJOR MARCA EN {game.title}</div>
            <div className="tr you" style={{ animationDelay: `${rows.length * 50 + 50}ms` }}>
              <div className="rk text-yellow">#{String(yourRank).padStart(2, "0")}</div>
              <div className="pl text-yellow">{user.name}</div>
              <div className="sc text-yellow [text-shadow:0_0_6px_rgba(245,255,0,0.5)]">
                {yourScore.toLocaleString("es-ES")}
              </div>
              <div className="dt">11/05/2026</div>
            </div>
          </>
        )}
      </div>

      <div className="mt-8 text-center">
        <Link href="/games" className="btn lg">
          VOLVER A LA BIBLIOTECA
        </Link>
      </div>
    </div>
  );
}
