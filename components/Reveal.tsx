"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

// Sección que aparece al entrar en pantalla (clases .reveal / .reveal.in).
export default function Reveal({ className, ...props }: ComponentPropsWithoutRef<"section">) {
  const ref = useRef<HTMLElement>(null);

  // El observador vive en el efecto: con cacheComponents se vuelve a crear al regresar.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <section ref={ref} className={`${className ?? ""} reveal`} {...props} />;
}
