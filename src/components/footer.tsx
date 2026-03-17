import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-neutral text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="font-bold text-xl">FoodPortal</span>
            </div>
            <p className="text-gray-300 text-sm">
              Your favorite food delivered from the best restaurants in town. Fresh, hot, and on time.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/meals" className="text-gray-300 hover:text-primary transition-colors">
                  Browse Meals
                </Link>
              </li>
              <li>
                <Link href="/providers" className="text-gray-300 hover:text-primary transition-colors">
                  Our Providers
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-gray-300 hover:text-primary transition-colors">
                  Become a Partner
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/meals?category=fast-food" className="text-gray-300 hover:text-primary transition-colors">
                  Fast Food
                </Link>
              </li>
              <li>
                <Link href="/meals?category=pizza" className="text-gray-300 hover:text-primary transition-colors">
                  Pizza
                </Link>
              </li>
              <li>
                <Link href="/meals?category=asian" className="text-gray-300 hover:text-primary transition-colors">
                  Asian
                </Link>
              </li>
              <li>
                <Link href="/meals?category=desserts" className="text-gray-300 hover:text-primary transition-colors">
                  Desserts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-300">
                <MapPin className="w-4 h-4" />
                <span>123 Food Street, City</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4" />
                <span>+1 234 567 890</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="w-4 h-4" />
                <span>support@foodportal.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} FoodPortal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
