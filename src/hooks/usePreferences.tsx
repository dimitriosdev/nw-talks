"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANGUAGE,
  DEFAULT_THEME,
  getTranslations,
  type AppTranslations,
  type Language,
  type ThemeMode,
} from "@/lib/localization";

interface PreferencesState {
  language: Language;
  setLanguage: (value: Language) => void;
  theme: ThemeMode;
  setTheme: (value: ThemeMode) => void;
  texts: AppTranslations;
}

const STORAGE_KEY = "nw-talks-preferences";

function getStoredPreferences(): { language: Language; theme: ThemeMode } {
  if (typeof window === "undefined") {
    return { language: DEFAULT_LANGUAGE, theme: DEFAULT_THEME };
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { language: DEFAULT_LANGUAGE, theme: DEFAULT_THEME };
  }

  try {
    const parsed = JSON.parse(raw) as {
      language?: Language;
      theme?: ThemeMode;
    };

    return {
      language:
        parsed.language === "el" || parsed.language === "en"
          ? parsed.language
          : DEFAULT_LANGUAGE,
      theme:
        parsed.theme === "light" || parsed.theme === "dark"
          ? parsed.theme
          : DEFAULT_THEME,
    };
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return { language: DEFAULT_LANGUAGE, theme: DEFAULT_THEME };
  }
}

const PreferencesContext = createContext<PreferencesState>({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => undefined,
  theme: DEFAULT_THEME,
  setTheme: () => undefined,
  texts: getTranslations(DEFAULT_LANGUAGE),
});

const serverPreferences = {
  language: DEFAULT_LANGUAGE,
  theme: DEFAULT_THEME,
};
let snapshot: { language: Language; theme: ThemeMode } | null = null;
const listeners = new Set<() => void>();

const getSnapshot = () => (snapshot ??= getStoredPreferences());
const getServerSnapshot = () => serverPreferences;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function updatePreferences(patch: Partial<typeof serverPreferences>) {
  snapshot = { ...getSnapshot(), ...patch };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  listeners.forEach((listener) => listener());
}

const setLanguage = (language: Language) => updatePreferences({ language });
const setTheme = (theme: ThemeMode) => updatePreferences({ theme });

export function PreferencesProvider({ children }: { children: ReactNode }) {
  // Server snapshot is used during hydration to prevent a mismatch
  const { language, theme } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.classList.toggle("dark", theme === "dark");
  }, [language, theme]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      theme,
      setTheme,
      texts: getTranslations(language),
    }),
    [language, theme],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
