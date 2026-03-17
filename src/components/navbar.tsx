"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore, useCartStore } from "@/store";
import { Role } from "@/types/user";
import { ShoppingCart, User, LogOut, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, fetchUser } = useAuthStore();
  const { getItemCount } = useCartStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  const isAuthPage = pathname === "/login" || pathname === "/register";

  if (isAuthPage) return null;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="font-bold text-xl text-gray-800">FoodPortal</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/meals"
              className={`hover:text-primary transition-colors ${
                pathname === "/meals" ? "text-primary font-semibold" : "text-gray-600"
              }`}
            >
              Meals
            </Link>
            <Link
              href="/providers"
              className={`hover:text-primary transition-colors ${
                pathname === "/providers" ? "text-primary font-semibold" : "text-gray-600"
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
                      className={`hover:text-primary transition-colors ${
                        pathname === "/orders" ? "text-primary font-semibold" : "text-gray-600"
                      }`}
                    >
                      My Orders
                    </Link>
                    <Link href="/cart" className="relative hover:text-primary transition-colors text-gray-600">
                      <ShoppingCart className="w-6 h-6" />
                      {cartCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                          {cartCount}
                        </span>
                      )}
                    </Link>
                  </>
                )}

                {user.role === Role.PROVIDER && (
                  <>
                    <Link
                      href="/provider/dashboard"
                      className={`hover:text-primary transition-colors ${
                        pathname.startsWith("/provider") ? "text-primary font-semibold" : "text-gray-600"
                      }`}
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/provider/meals"
                      className={`hover:text-primary transition-colors ${
                        pathname === "/provider/meals" ? "text-primary font-semibold" : "text-gray-600"
                      }`}
                    >
                      My Meals
                    </Link>
                    <Link
                      href="/provider/orders"
                      className={`hover:text-primary transition-colors ${
                        pathname === "/provider/orders" ? "text-primary font-semibold" : "text-gray-600"
                      }`}
                    >
                      Orders
                    </Link>
                  </>
                )}

                {user.role === Role.ADMIN && (
                  <>
                    <Link
                      href="/admin/dashboard"
                      className={`hover:text-primary transition-colors ${
                        pathname.startsWith("/admin") ? "text-primary font-semibold" : "text-gray-600"
                      }`}
                    >
                      Admin
                    </Link>
                  </>
                )}
              </>
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="flex items-center gap-2 cursor-pointer">
                  <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                </div>
                <ul tabIndex={0} className="dropdown-content menu p-2 shadow-lg bg-white rounded-box w-52 mt-2">
                  <li>
                    <Link href="/profile">Profile</Link>
                  </li>
                  <li>
                    <button onClick={handleSignOut} className="text-red-500">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-gray-600 hover:text-primary transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col gap-4">
              <Link href="/meals" className="text-gray-600" onClick={() => setIsMenuOpen(false)}>
                Meals
              </Link>
              <Link href="/providers" className="text-gray-600" onClick={() => setIsMenuOpen(false)}>
                Providers
              </Link>
              {user && user.role === Role.CUSTOMER && (
                <>
                  <Link href="/orders" className="text-gray-600" onClick={() => setIsMenuOpen(false)}>
                    My Orders
                  </Link>
                  <Link href="/cart" className="text-gray-600 relative" onClick={() => setIsMenuOpen(false)}>
                    Cart
                    {cartCount > 0 && (
                      <span className="ml-2 bg-primary text-white text-xs px-2 py-0.5 rounded-full">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </>
              )}
              {user && user.role === Role.PROVIDER && (
                <>
                  <Link href="/provider/dashboard" className="text-gray-600">
                    Dashboard
                  </Link>
                  <Link href="/provider/meals" className="text-gray-600">
                    My Meals
                  </Link>
                  <Link href="/provider/orders" className="text-gray-600">
                    Orders
                  </Link>
                </>
              )}
              {user && user.role === Role.ADMIN && (
                <Link href="/admin/dashboard" className="text-gray-600">
                  Admin
                </Link>
              )}
              {user ? (
                <button onClick={handleSignOut} className="text-left text-red-500">
                  Sign Out
                </button>
              ) : (
                <div className="flex gap-2">
                  <Link href="/login" className="flex-1 text-center py-2 border border-gray-300 rounded-lg">
                    Sign In
                  </Link>
                  <Link href="/register" className="flex-1 text-center py-2 bg-primary text-white rounded-lg">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
