import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export interface Tab {
  path: string;
  label: string;
  closable: boolean;
}

const HOME_TAB: Tab = {
  path: 'consultation',
  label: 'Consultations',
  closable: false,
};

interface TabsContextValue {
  tabs: Tab[];
  activePath: string;
  openTab: (path: string, label: string) => void;
  closeTab: (path: string) => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

export function TabsProvider({ children }: { children: ReactNode }) {
  const [tabs, setTabs] = useState<Tab[]>([HOME_TAB]);
  const navigate = useNavigate();
  const location = useLocation();
  const activePath =
    location.pathname.replace(/^\/home\//, '') || HOME_TAB.path;

  const openTab = (path: string, label: string) => {
    setTabs((prev) =>
      prev.some((tab) => tab.path === path)
        ? prev
        : [...prev, { path, label, closable: path !== HOME_TAB.path }],
    );
    navigate(`/home/${path}`);
  };

  const closeTab = (path: string) => {
    if (path === HOME_TAB.path) return;

    setTabs((prev) => {
      const index = prev.findIndex((tab) => tab.path === path);
      if (index === -1) return prev;
      //filter out by closed tab path
      const next = prev.filter((tab) => tab.path !== path);

      if (activePath === path) {
        const fallback = next[index - 1] ?? next[0] ?? HOME_TAB;
        navigate(`/home/${fallback.path}`);
      }

      return next;
    });
  };

  return (
    <TabsContext.Provider value={{ tabs, activePath, openTab, closeTab }}>
      {children}
    </TabsContext.Provider>
  );
}

export function useTabs() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('useTabs must be used within a TabsProvider');
  }
  return context;
}
