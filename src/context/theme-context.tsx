"use client";

import React, { createContext, useContext, useMemo } from "react";
import {
    ThemeProvider as NextThemesProvider,
    useTheme as useNextTheme,
} from "next-themes";

type Theme = "light" | "dark";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function ThemeContextBridge({ children }: { children: React.ReactNode }) {
    const { resolvedTheme, setTheme } = useNextTheme();
    const theme = resolvedTheme === "dark" ? "dark" : "light";
    const value = useMemo<ThemeContextType>(
        () => ({
            theme,
            toggleTheme: () => {
                setTheme(theme === "dark" ? "light" : "dark");
            },
        }),
        [setTheme, theme],
    );

    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
            storageKey="food-portal-theme"
        >
            <ThemeContextBridge>{children}</ThemeContextBridge>
        </NextThemesProvider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
