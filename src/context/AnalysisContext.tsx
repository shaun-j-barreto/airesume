"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AnalyzeResponse, HistoryEntry } from "@/lib/analyzer/types";
import {
  ACTIVE_KEY,
  HISTORY_KEY,
  clearHistory,
  clearLegacyKeys,
  persistAnalysis,
  readSnapshot,
  removeEntry,
  setActiveEntry,
} from "@/lib/client/analysis-store";
import { SAMPLE_ANALYSIS } from "@/lib/client/sample-analysis";

export type AnalysisStatus = "idle" | "loading" | "ready" | "error";

type AnalysisContextValue = {
  status: AnalysisStatus;
  entries: HistoryEntry[];
  activeId: string | null;
  active: HistoryEntry | null;
  storageError: boolean;
  saveAnalysis: (response: AnalyzeResponse) => void;
  loadSample: () => void;
  selectEntry: (id: string) => void;
  deleteEntry: (id: string) => void;
  clearAll: () => void;
  retry: () => void;
};

const AnalysisContext = createContext<AnalysisContextValue | undefined>(
  undefined,
);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AnalysisStatus>("idle");
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [storageError, setStorageError] = useState(false);

  const hydrate = useCallback(() => {
    setStatus("loading");
    clearLegacyKeys();
    const snapshot = readSnapshot();
    setEntries(snapshot.entries);
    setActiveId(snapshot.activeId);
    setStorageError(snapshot.error);
    setStatus(snapshot.error && snapshot.entries.length === 0 ? "error" : "ready");
  }, []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== HISTORY_KEY && event.key !== ACTIVE_KEY) return;
      const snapshot = readSnapshot();
      setEntries(snapshot.entries);
      setActiveId(snapshot.activeId);
      setStorageError(snapshot.error);
      setStatus(
        snapshot.error && snapshot.entries.length === 0 ? "error" : "ready",
      );
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saveAnalysis = useCallback((response: AnalyzeResponse) => {
    const snapshot = persistAnalysis(response);
    setEntries(snapshot.entries);
    setActiveId(snapshot.activeId);
    setStorageError(snapshot.error);
    setStatus("ready");
  }, []);

  const loadSample = useCallback(() => {
    const snapshot = persistAnalysis(SAMPLE_ANALYSIS, { isSample: true });
    setEntries(snapshot.entries);
    setActiveId(snapshot.activeId);
    setStorageError(snapshot.error);
    setStatus("ready");
  }, []);

  const selectEntry = useCallback((id: string) => {
    setActiveId(id);
    setActiveEntry(id);
  }, []);

  const deleteEntry = useCallback(
    (id: string) => {
      const snapshot = removeEntry(id, activeId);
      setEntries(snapshot.entries);
      setActiveId(snapshot.activeId);
      setStatus(
        snapshot.error && snapshot.entries.length === 0 ? "error" : "ready",
      );
    },
    [activeId],
  );

  const clearAll = useCallback(() => {
    const snapshot = clearHistory();
    setEntries(snapshot.entries);
    setActiveId(snapshot.activeId);
    setStatus(snapshot.error ? "error" : "ready");
  }, []);

  const active = useMemo(() => {
    if (entries.length === 0) return null;
    return entries.find((entry) => entry.id === activeId) ?? entries[0];
  }, [entries, activeId]);

  const value = useMemo<AnalysisContextValue>(
    () => ({
      status,
      entries,
      activeId,
      active,
      storageError,
      saveAnalysis,
      loadSample,
      selectEntry,
      deleteEntry,
      clearAll,
      retry: hydrate,
    }),
    [
      status,
      entries,
      activeId,
      active,
      storageError,
      saveAnalysis,
      loadSample,
      selectEntry,
      deleteEntry,
      clearAll,
      hydrate,
    ],
  );

  return (
    <AnalysisContext.Provider value={value}>
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis(): AnalysisContextValue {
  const context = useContext(AnalysisContext);

  if (!context) {
    throw new Error("useAnalysis must be used within an AnalysisProvider");
  }

  return context;
}
