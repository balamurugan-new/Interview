import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "./AuthContext";

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);

  const refresh = useCallback(async () => {
    if (!user) return;
    try {
      const data = await api.getProgress();
      setProgress(data);
    } catch (err) {
      // Silently ignore; status bar just won't update this cycle.
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return <ProgressContext.Provider value={{ progress, refresh }}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  return useContext(ProgressContext);
}
