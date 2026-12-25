"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";

export type ViewMode = "human" | "machine";

interface ModeContextValue {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
}

const ModeContext = createContext<ModeContextValue>({
  mode: "human",
  setMode: () => {},
});

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): ViewMode {
  const params = new URLSearchParams(window.location.search);
  const urlMode = params.get("mode");
  if (urlMode === "machine" || urlMode === "human") return urlMode;
  const saved = localStorage.getItem("view_mode");
  if (saved === "machine" || saved === "human") return saved;
  return "human";
}

function getServerSnapshot(): ViewMode {
  return "human";
}

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setMode = useCallback((newMode: ViewMode) => {
    localStorage.setItem("view_mode", newMode);
    const url = new URL(window.location.href);
    if (newMode === "human") {
      url.searchParams.delete("mode");
    } else {
      url.searchParams.set("mode", newMode);
    }
    window.history.replaceState({}, "", url.toString());
    emit();
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  return useContext(ModeContext);
}
