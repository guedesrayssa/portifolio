"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const EffectsContext = createContext({ effectsEnabled: true, toggleEffects: () => {} });

export function useEffects() { return useContext(EffectsContext); }

export function MotionProvider({ children }: { children: ReactNode }) {
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const value = useMemo(() => ({ effectsEnabled, toggleEffects: () => setEffectsEnabled(current => !current) }), [effectsEnabled]);
  useEffect(() => {
    document.documentElement.dataset.effects = effectsEnabled ? "on" : "off";
    return () => { delete document.documentElement.dataset.effects; };
  }, [effectsEnabled]);
  return (
    <EffectsContext.Provider value={value}>{children}</EffectsContext.Provider>
  );
}
