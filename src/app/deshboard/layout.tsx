"use client";

import { AdminHeader } from "@/components/admin-header";
import { AdminSidebar } from "@/components/admin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useAuthStore } from "@/store";
import { Role } from "@/types/user";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DeshboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, isLoading, fetchUser } = useAuthStore();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        if (!user && !isLoading) {
            fetchUser();
        }
    }, [fetchUser, isLoading, user]);

    useEffect(() => {
        if (isLoading || !user) return;

        if (pathname === "/deshboard") {
            if (user.role === Role.ADMIN) {
                router.replace("/deshboard/Admin-deshboard");
                return;
            }
            if (user.role === Role.PROVIDER) {
                router.replace("/deshboard/Provider-deshboard");
                return;
            }
            router.replace("/deshboard/Customar-deshboard");
        }

        if (
            user.role === Role.ADMIN &&
            !pathname.startsWith("/deshboard/Admin-deshboard")
        ) {
            router.replace("/deshboard/Admin-deshboard");
            return;
        }

        if (
            user.role === Role.PROVIDER &&
            !pathname.startsWith("/deshboard/Provider-deshboard")
        ) {
            router.replace("/deshboard/Provider-deshboard");
            return;
        }

        if (
            user.role === Role.CUSTOMER &&
            !pathname.startsWith("/deshboard/Customar-deshboard")
        ) {
            router.replace("/deshboard/Customar-deshboard");
        }
    }, [isLoading, pathname, router, user]);

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-base-200">
                <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-primary" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-base-200">
                <div className="text-center space-y-3">
                    <h2 className="text-xl font-semibold">
                        Authentication required
                    </h2>
                    <p className="text-muted-foreground">
                        Please sign in to access your dashboard.
                    </p>
                    <button
                        className="btn btn-primary"
                        onClick={() =>
                            router.push("/login?redirect=/deshboard")
                        }
                    >
                        Sign In
                    </button>
                </div>
            </div>
        );
    }

    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full bg-base-200 text-foreground">
                <AdminSidebar />
                <AdminSidebar
                    open={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                    isMobile
                />
                <SidebarInset className="min-h-screen bg-base-200">
                    <AdminHeader
                        onMenuClick={() => setSidebarOpen((prev) => !prev)}
                    />
                    <main className="flex-1 overflow-auto bg-base-200">
                        <div className="mx-auto w-full max-w-7xl p-4 lg:p-8">
                            {children}
                        </div>
                    </main>
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
}
