import {
    Facebook,
    Instagram,
    Mail,
    MapPin,
    Phone,
    Twitter
} from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-slate-900 dark:bg-black text-gray-300 dark:text-gray-400">
            {/* Main Footer Content */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Section */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-md">
                                <span className="text-white font-bold text-xl">
                                    F
                                </span>
                            </div>
                            <span className="font-bold text-xl text-white">
                                FoodPortal
                            </span>
                        </div>
                        <p className="text-gray-400 dark:text-gray-500 text-sm leading-relaxed mb-4">
                            Your favorite food delivered from the best
                            restaurants in town. Fresh, hot, and on time.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="p-2 rounded-full bg-slate-800 dark:bg-slate-800 text-orange-500 hover:bg-orange-500 hover:text-white transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="p-2 rounded-full bg-slate-800 dark:bg-slate-800 text-orange-500 hover:bg-orange-500 hover:text-white transition-colors"
                                aria-label="Twitter"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="p-2 rounded-full bg-slate-800 dark:bg-slate-800 text-orange-500 hover:bg-orange-500 hover:text-white transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-6 text-white">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/meals"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-sm"
                                >
                                    Browse Meals
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/providers"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-sm"
                                >
                                    Our Providers
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/register"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-sm"
                                >
                                    Become a Partner
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-sm"
                                >
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="font-semibold mb-6 text-white">
                            Popular Categories
                        </h4>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/meals"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-sm"
                                >
                                    Fast Food
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/meals"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-sm"
                                >
                                    Pizza
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/meals"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-sm"
                                >
                                    Asian
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/meals"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-sm"
                                >
                                    Desserts
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h4 className="font-semibold mb-6 text-white">
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm">
                                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-400 dark:text-gray-500">
                                    123 Food Street, City 12345
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                                <a
                                    href="tel:+1234567890"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                                >
                                    +1 234 567 890
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0" />
                                <a
                                    href="mailto:support@foodportal.com"
                                    className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                                >
                                    support@foodportal.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-700 dark:border-slate-800 my-8"></div>

                {/* Bottom Footer */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-400 dark:text-gray-500 text-sm">
                        &copy; 2024 FoodPortal. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <Link
                            href="/"
                            className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            href="/"
                            className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                        >
                            Terms of Service
                        </Link>
                        <Link
                            href="/"
                            className="text-gray-400 dark:text-gray-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                        >
                            Cookie Policy
                        </Link>
                    </div>
                </div>
            </div>

            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
                <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl"></div>
            </div>
        </footer>
    );
}
