"use client";

import { Footer, Navbar } from "@/components";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface LayoutWrapperProps {
    children: ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
    const pathname = usePathname();

    // Don't show navbar/footer on admin and provider routes
    const isAdminRoute =
        pathname.startsWith("/admin") ||
        pathname.startsWith("/provider") ||
        pathname.startsWith("/deshboard");
    const isAuthPage = pathname === "/login" || pathname === "/register";

    return (
        <div className="min-h-screen flex flex-col">
            {!isAdminRoute && !isAuthPage && <Navbar />}
            <main className="flex-1">{children}</main>
            {!isAdminRoute && !isAuthPage && <Footer />}
        </div>
    );
}
