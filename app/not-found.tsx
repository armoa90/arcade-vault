import Link from "next/link";

export default function NotFound() {
  return (
    <div className="fade-in px-4 py-24 text-center">
      <div className="pixel neon-magenta flicker text-[clamp(56px,14vw,128px)]">404</div>
      <h1 className="pixel neon-cyan mt-6 mb-0 text-[clamp(14px,3vw,24px)]">GAME OVER</h1>
      <p className="mt-4 mb-8 text-ink-dim">
        Esta pantalla no existe en el vault. Elige un juego en la biblioteca.
      </p>
      <Link href="/games" className="btn lg">
        VOLVER AL VAULT
      </Link>
    </div>
  );
}
