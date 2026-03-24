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
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
                <h1 className="text-base font-semibold text-sidebar-foreground">
                    {user?.role === Role.ADMIN
                        ? "Admin Console"
                        : user?.role === Role.PROVIDER
                          ? "Provider Console"
                          : "Customer Console"}
                </h1>
                {isMobile && onClose && (
                    <button
                        onClick={onClose}
                        className="text-sidebar-foreground/80 hover:bg-sidebar-accent p-1 rounded"
                    >
                        <X className="h-5 w-5" />
                    </button>
                )}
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
                                        "h-10",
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

            <SidebarFooter className="border-t p-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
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
                        "fixed left-0 top-0 h-full w-72 bg-background border-r z-50 transition-transform duration-300",
                        open ? "translate-x-0" : "-translate-x-full",
                    )}
                    onClick={(e) => e.stopPropagation()}
                >
                    {sidebarContent}
                </div>
            </div>
        );
    }

    return <Sidebar>{sidebarContent}</Sidebar>;
}
