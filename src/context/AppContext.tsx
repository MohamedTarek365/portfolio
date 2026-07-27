import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { DatabaseContent } from "../types";

const LOCAL_FALLBACK: DatabaseContent = {} as DatabaseContent;

interface AppContextType {
  db: DatabaseContent | null;
  loading: boolean;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  reload: () => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<DatabaseContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const reload = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/public-data");

      if (!res.ok) throw new Error();

      setDb(await res.json());
    } catch {
      setDb(LOCAL_FALLBACK);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (darkMode)
      root.classList.add("dark");
    else
      root.classList.remove("dark");
  }, [darkMode]);

  return (
    <AppContext.Provider
      value={{
        db,
        loading,
        darkMode,
        setDarkMode,
        reload,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);

  if (!ctx)
    throw new Error("useApp must be used inside AppProvider");

  return ctx;
}