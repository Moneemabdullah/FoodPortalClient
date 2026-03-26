"use client";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem
} from "@/components/ui/sidebar";
import {
    adminRoutes,
    customerRoutes,
    providerRoutes,
} from "@/lib/admin-routes";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store";
import { Role } from "@/types/user";
import { LogOut, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface AdminSidebarProps {
    open?: boolean;
    onClose?: () => void;
    isMobile?: boolean;
}

export function AdminSidebar({
    open = true,
    onClose,
    isMobile = false,
}: AdminSidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, signOut } = useAuthStore();

    const routes =
        user?.role === Role.ADMIN
            ? adminRoutes
            : user?.role === Role.PROVIDER
              ? providerRoutes
              : customerRoutes;

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");

    const handleSignOut = async () => {
        await signOut();
        router.push("/");
    };

    const sidebarContent = (
        <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
            <div className="border-b border-sidebar-border p-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.24em] text-sidebar-foreground/60">
                            Food Portal
                        </p>
                        <h1 className="mt-1 text-base font-semibold text-sidebar-foreground">
                    {user?.role === Role.ADMIN
                        ? "Admin Console"
                        : user?.role === Role.PROVIDER
                          ? "Provider Console"
                          : "Customer Console"}
                        </h1>
                    </div>
                {isMobile && onClose && (
                    <button
                        onClick={onClose}
                        className="rounded p-1 text-sidebar-foreground/80 hover:bg-sidebar-accent"
                    >
                        <X className="h-5 w-5" />
                    </button>
                )}
                </div>
            </div>

            <SidebarContent className="p-2">
                <SidebarMenu>
                    {routes.map((route) => {
                        const Icon = route.icon;
                        const active = isActive(route.href);
                        return (
                            <SidebarMenuItem key={route.href}>
                                <SidebarMenuButton
                                    isActive={active}
                                    className={cn(
                                        "h-auto min-h-11 px-3 py-2 text-sidebar-foreground",
                                        active && "font-semibold",
                                    )}
                                    render={
                                        <Link
                                            href={route.href}
                                            onClick={onClose}
                                        >
                                            <Icon className="h-4 w-4" />
                                            <span>{route.title}</span>
                                        </Link>
                                    }
                                />
                            </SidebarMenuItem>
                        );
                    })}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border p-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            className="text-sidebar-foreground"
                            render={
                                <button type="button" onClick={handleSignOut}>
                                    <LogOut className="h-4 w-4" />
                                    <span>Sign Out</span>
                                </button>
                            }
                        />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </div>
    );

    if (isMobile) {
        return (
            <div
                className={cn(
                    "fixed inset-0 z-40 transition-opacity duration-300",
                    open
                        ? "bg-black/50 opacity-100"
                        : "bg-black/0 opacity-0 pointer-events-none",
                )}
                onClick={onClose}
            >
                <div
                    className={cn(
                        "fixed left-0 top-0 z-50 h-full w-72 border-r border-sidebar-border bg-sidebar transition-transform duration-300",
                        open ? "translate-x-0" : "-translate-x-full",
                    )}
                    onClick={(e) => e.stopPropagation()}
                >
                    {sidebarContent}
                </div>
            </div>
        );
    }

    return <Sidebar className="border-r border-sidebar-border">{sidebarContent}</Sidebar>;
}
