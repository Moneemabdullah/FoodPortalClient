"use client";

import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store";
import { Role } from "@/types/user";
import { Home, LogOut, Menu } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface AdminHeaderProps {
    onMenuClick: () => void;
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
    const router = useRouter();
    const { user, signOut } = useAuthStore();

    const handleSignOut = async () => {
        await signOut();
        router.push("/");
    };

    return (
        <header className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4 flex items-center justify-between">
            {/* Mobile Menu Toggle */}
            <button
                onClick={onMenuClick}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
                <Menu className="h-6 w-6 text-gray-600" />
            </button>

            {/* Title - hidden on mobile if needed */}
            <div className="hidden sm:block flex-1">
                <h2 className="text-2xl font-bold text-gray-900">
                    {user?.role === Role.ADMIN
                        ? "Admin Panel"
                        : user?.role === Role.PROVIDER
                          ? "Provider Workspace"
                          : "Customer Workspace"}
                </h2>
            </div>

            {/* User Info & Actions */}
            <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-3 text-sm">
                    <div className="text-right">
                        <p className="font-medium text-gray-900">
                            {user?.name}
                        </p>
                        <p className="text-gray-500">{user?.role}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
                        {user?.name?.substring(0, 2).toUpperCase()}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Link href="/">
                        <Button size="sm" variant="outline" className="gap-2">
                            <Home className="h-4 w-4" />
                            <span className="hidden sm:inline">Home</span>
                        </Button>
                    </Link>

                    <Button
                        size="sm"
                        variant="destructive"
                        onClick={handleSignOut}
                        className="gap-2"
                    >
                        <LogOut className="h-4 w-4" />
                        <span className="hidden sm:inline">Sign Out</span>
                    </Button>
                </div>
            </div>
        </header>
    );
}
