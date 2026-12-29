"use client";

import { useSyncExternalStore } from "react";

export type User = { name: string }; // mayúsculas, máximo 10 caracteres

const KEY = "av_user";
const listeners = new Set<() => void>();

// useSyncExternalStore exige la misma referencia mientras el valor no cambie.
let cachedRaw: string | null = null;
let cachedUser: User | null = null;

function parseUser(raw: string | null): User | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (
      typeof value === "object" &&
      value !== null &&
      "name" in value &&
      typeof value.name === "string" &&
      value.name
    ) {
      return { name: value.name };
    }
  } catch {
    // JSON inválido: se trata como invitado.
  }
  return null;
}

function readUser(): User | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    // localStorage no disponible: se trata como invitado.
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedUser = parseUser(raw);
  }
  return cachedUser;
}

// En el servidor siempre se renderiza como invitado.
function readServerUser(): User | null {
  return null;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // cambios desde otra pestaña
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function saveUser(user: User) {
  try {
    localStorage.setItem(KEY, JSON.stringify(user));
  } catch {
    // Sin almacenamiento la sesión no se guarda.
  }
  notify();
}

export function clearUser() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Sin almacenamiento no hay nada que borrar.
  }
  notify();
}

export function useUser(): User | null {
  return useSyncExternalStore(subscribe, readUser, readServerUser);
}
