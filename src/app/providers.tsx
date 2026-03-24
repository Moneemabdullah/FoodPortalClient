"use client";

import { ToastContainer } from "@/components/toast-container";
import { ThemeProvider, ToastProvider } from "@/context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";

export function Providers({ children }: { children: ReactNode }) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 60 * 1000,
                        retry: 1,
                    },
                },
            }),
    );

    return (
        <ThemeProvider>
            <ToastProvider>
                <QueryClientProvider client={queryClient}>
                    {children}
                    <ToastContainer />
                </QueryClientProvider>
            </ToastProvider>
        </ThemeProvider>
    );
}
