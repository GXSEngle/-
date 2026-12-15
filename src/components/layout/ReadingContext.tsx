import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

interface ReadingContextValue {
  activeAnchor: string;
  setActiveAnchor: (anchor: string) => void;
  progress: number;
  setProgress: (progress: number) => void;
}

const ReadingContext = createContext<ReadingContextValue | null>(null);

export function ReadingProvider({ children }: { children: ReactNode }) {
  const [activeAnchor, setActiveAnchor] = useState('opener');
  const [progress, setProgress] = useState(0);

  const value = useMemo(
    () => ({ activeAnchor, setActiveAnchor, progress, setProgress }),
    [activeAnchor, progress],
  );

  return <ReadingContext.Provider value={value}>{children}</ReadingContext.Provider>;
}

export function useReading(): ReadingContextValue {
  const context = useContext(ReadingContext);
  if (!context) throw new Error('useReading 必须在 ReadingProvider 内使用');
  return context;
}
