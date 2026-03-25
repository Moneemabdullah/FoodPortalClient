"use client";

import { useTheme } from "@/context";
import { useToast } from "@/context/toast-context";
import { useAuthStore, useCartStore } from "@/store";
import { Role } from "@/types/user";
import { LogOut, Menu, ShoppingCart, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, signOut, fetchUser } = useAuthStore();
    const { getItemCount } = useCartStore();
    const { theme, toggleTheme } = useTheme();
    const { addToast } = useToast();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    useEffect(() => {
        fetchUser();
    }, [fetchUser]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const cartCount = getItemCount();

    const getDashboardPath = () => {
        if (!user) return "/login";
        if (user.role === Role.ADMIN) return "/deshboard/Admin-deshboard";
        if (user.role === Role.PROVIDER) return "/deshboard/Provider-deshboard";
        return "/deshboard/Customar-deshboard";
    };

    const getAccountPath = () => {
        if (!user) return "/login";
        if (user.role === Role.ADMIN)
            return "/deshboard/Admin-deshboard/account";
        if (user.role === Role.PROVIDER)
            return "/deshboard/Provider-deshboard/account";
        return "/deshboard/Customar-deshboard/account";
    };

    const handleSignOut = async () => {
        await signOut();
        addToast("Signed out successfully", "success");
        router.push("/");
        setIsProfileOpen(false);
    };

    const isAuthPage = pathname === "/login" || pathname === "/register";

    if (isAuthPage) return null;

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? "bg-white dark:bg-slate-950 shadow-md py-2"
                    : "bg-white/80 dark:bg-slate-950/80 backdrop-blur py-4"
            }`}
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 shrink-0">
                        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-md">
                            <span className="text-white font-bold text-xl">
                                F
                            </span>
                        </div>
                        <span className="font-bold text-xl text-gray-800 dark:text-gray-100 hidden sm:inline">
                            FoodPortal
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            href="/meals"
                            className={`transition-colors ${
                                pathname === "/meals"
                                    ? "text-orange-500 font-semibold"
                                    : "text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400"
                            }`}
                        >
                            Meals
                        </Link>
                        <Link
                            href="/providers"
                            className={`transition-colors ${
                                pathname === "/providers"
                                    ? "text-orange-500 font-semibold"
                                    : "text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400"
                            }`}
                        >
                            Providers
                        </Link>

                        {user && (
                            <>
                                {user.role === Role.CUSTOMER && (
                                    <>
                                        <Link
                                            href="/orders"
                                            className={`transition-colors ${
                                                pathname === "/orders"
                                                    ? "text-orange-500 font-semibold"
                                                    : "text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400"
                                            }`}
                                        >
                                            My Orders
                                        </Link>
                                        <Link
                                            href="/cart"
                                            className="relative text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                                        >
                                            <ShoppingCart className="w-6 h-6" />
                                            {cartCount > 0 && (
                                                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                                    {cartCount}
                                                </span>
                                            )}
                                        </Link>
                                    </>
                                )}

                                {user.role === Role.PROVIDER && (
                                    <Link
                                        href="/deshboard/Provider-deshboard"
                                        className={`transition-colors ${
                                            pathname.startsWith(
                                                "/deshboard/Provider-deshboard",
                                            )
                                                ? "text-orange-500 font-semibold"
                                                : "text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400"
                                        }`}
                                    >
                                        Dashboard
                                    </Link>
                                )}

                                {user.role === Role.ADMIN && (
                                    <Link
                                        href="/deshboard/Admin-deshboard"
                                        className={`transition-colors ${
                                            pathname.startsWith(
                                                "/deshboard/Admin-deshboard",
                                            )
                                                ? "text-orange-500 font-semibold"
                                                : "text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400"
                                        }`}
                                    >
                                        Admin Panel
                                    </Link>
                                )}
                            </>
                        )}
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-4">
                        {/* Theme Toggle
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === "light" ? (
                                <Moon className="w-5 h-5" />
                            ) : (
                                <Sun className="w-5 h-5" />
                            )}
                        </button> */}

                        {/* Auth Section - Desktop */}
                        <div className="hidden sm:block">
                            {user ? (
                                <div className="relative">
                                    <button
                                        onClick={() =>
                                            setIsProfileOpen(!isProfileOpen)
                                        }
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        <div className="w-8 h-8 bg-linear-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-md overflow-hidden">
                                            {user.image ? (
                                                <img
                                                    src={user.image}
                                                    alt={user.name}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        const target = e.currentTarget;
                                                        target.style.display = "none";
                                                        target.nextElementSibling?.classList.remove("hidden");
                                                    }}
                                                />
                                            ) : null}
                                            <span className={`text-white text-sm font-bold ${user.image ? "hidden" : ""}`}>
                                                {user.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </span>
                                        </div>
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                            {user.name}
                                        </span>
                                    </button>

                                    {/* Profile Dropdown */}
                                    {isProfileOpen && (
                                        <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 py-1 z-50">
                                            <div className="px-4 py-3 border-b border-gray-200 dark:border-slate-700">
                                                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                                    {user.name}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                    {user.email}
                                                </p>
                                                <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200">
                                                    {user.role}
                                                </span>
                                            </div>

                                            <Link
                                                href={getDashboardPath()}
                                                onClick={() =>
                                                    setIsProfileOpen(false)
                                                }
                                                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                                            >
                                                <ShoppingCart className="w-4 h-4" />
                                                <span>Dashboard</span>
                                            </Link>

                                            <Link
                                                href={getAccountPath()}
                                                onClick={() =>
                                                    setIsProfileOpen(false)
                                                }
                                                className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                                            >
                                                <User className="w-4 h-4" />
                                                <span>Account</span>
                                            </Link>

                                            <button
                                                onClick={handleSignOut}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors border-t border-gray-200 dark:border-slate-700 mt-1"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                <span>Sign Out</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Link
                                        href="/login"
                                        className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors shadow-md"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="sm:hidden p-2"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? (
                                <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                            ) : (
                                <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="sm:hidden mt-4 pb-4 space-y-2">
                        {user && (
                            <div className="px-4 py-3 border-b border-gray-200 dark:border-slate-700 flex items-center gap-3">
                                <div className="w-10 h-10 bg-linear-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-md overflow-hidden shrink-0">
                                    {user.image ? (
                                        <img
                                            src={user.image}
                                            alt={user.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-white text-sm font-bold">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                        {user.name}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {user.role}
                                    </p>
                                </div>
                            </div>
                        )}
                        <Link
                            href="/meals"
                            className="block px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Meals
                        </Link>
                        <Link
                            href="/providers"
                            className="block px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Providers
                        </Link>
                        {user && user.role === Role.CUSTOMER && (
                            <>
                                <Link
                                    href="/orders"
                                    className="block px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    My Orders
                                </Link>
                                <Link
                                    href="/cart"
                                    className="block px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Cart {cartCount > 0 && `(${cartCount})`}
                                </Link>
                            </>
                        )}
                        {user && user.role === Role.PROVIDER && (
                            <Link
                                href="/deshboard/Provider-deshboard"
                                className="block px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Dashboard
                            </Link>
                        )}
                        {user && user.role === Role.ADMIN && (
                            <Link
                                href="/deshboard/Admin-deshboard"
                                className="block px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Admin Panel
                            </Link>
                        )}
                        {user ? (
                            <button
                                onClick={() => {
                                    handleSignOut();
                                    setIsMenuOpen(false);
                                }}
                                className="block w-full text-left px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors border-t border-gray-200 dark:border-slate-700 mt-2"
                            >
                                Sign Out
                            </button>
                        ) : (
                            <div className="flex gap-2 px-4 py-2 border-t border-gray-200 dark:border-slate-700 mt-2">
                                <Link
                                    href="/login"
                                    className="flex-1 text-center py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/register"
                                    className="flex-1 text-center py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
