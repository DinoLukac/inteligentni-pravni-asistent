// src/context/AppContext.tsx
import React, { createContext, useContext, useMemo, useState } from "react";
import type { AppError } from "../types/models";

type AppContextValue = {
  isLoading: boolean;
  setLoading: (v: boolean) => void;
  error: AppError | null;
  setError: (e: AppError | null) => void;
  lastAiResult: string | null;
  setLastAiResult: (v: string | null) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<AppError | null>(null);
  const [lastAiResult, setLastAiResult] = useState<string | null>(null);

  const value = useMemo(
    () => ({
      isLoading,
      setLoading,
      error,
      setError,
      lastAiResult,
      setLastAiResult,
    }),
    [isLoading, error, lastAiResult]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
};