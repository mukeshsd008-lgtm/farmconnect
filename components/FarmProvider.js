"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const FarmContext = createContext(null);

export function FarmProvider({ children }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [pending, setPending] = useState(false);

  const refresh = useCallback(async () => {
    const response = await fetch("/api/state", { cache: "no-store" });
    if (!response.ok) throw new Error("Farm Connect could not open its records.");
    setData(await response.json());
    setError("");
  }, []);

  useEffect(() => {
    refresh().catch((reason) => setError(reason.message));
  }, [refresh]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  async function act(type, payload, success) {
    setPending(true);
    try {
      const response = await fetch("/api/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, payload }),
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json.error || "Request failed");
      setData(json.state);
      if (success) setToast(success);
      return json.state;
    } catch (reason) {
      setToast(reason.message);
      throw reason;
    } finally {
      setPending(false);
    }
  }

  return (
    <FarmContext.Provider value={{ data, ready: Boolean(data), error, refresh, act, toast, setToast, pending }}>
      {children}
    </FarmContext.Provider>
  );
}

export function useFarm() {
  const context = useContext(FarmContext);
  if (!context) throw new Error("useFarm must be used inside FarmProvider");
  return context;
}
