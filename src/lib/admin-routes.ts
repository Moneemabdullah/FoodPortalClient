import {
    BadgeCheck,
    BriefcaseBusiness,
    LayoutDashboard,
    LucideIcon,
    ShoppingCart,
    TagsIcon,
    User,
    Users,
    Utensils,
} from "lucide-react";

export interface AdminRoute {
    title: string;
    href: string;
    icon: LucideIcon;
    description?: string;
}

export const adminRoutes: AdminRoute[] = [
    {
        title: "Dashboard",
        href: "/deshboard/Admin-deshboard",
        icon: LayoutDashboard,
        description: "Overview and statistics",
    },
    {
        title: "User Management",
        href: "/deshboard/Admin-deshboard/users",
        icon: Users,
        description: "Manage all users",
    },
    {
        title: "Provider Management",
        href: "/deshboard/Admin-deshboard/providers",
        icon: BriefcaseBusiness,
        description: "Manage providers",
    },
    {
        title: "Orders",
        href: "/deshboard/Admin-deshboard/orders",
        icon: ShoppingCart,
        description: "Manage all orders",
    },
    {
        title: "Categories",
        href: "/deshboard/Admin-deshboard/categories",
        icon: TagsIcon,
        description: "Manage meal categories",
    },
    {
        title: "Account Management",
        href: "/deshboard/Admin-deshboard/account",
        icon: BadgeCheck,
        description: "Manage your profile",
    },
];

export const providerRoutes: AdminRoute[] = [
    {
        title: "Dashboard",
        href: "/deshboard/Provider-deshboard",
        icon: LayoutDashboard,
        description: "Your restaurant dashboard",
    },
    {
        title: "Meals",
        href: "/deshboard/Provider-deshboard/meals",
        icon: Utensils,
        description: "Manage your meals",
    },
    {
        title: "Orders",
        href: "/deshboard/Provider-deshboard/orders",
        icon: ShoppingCart,
        description: "Manage your orders",
    },
    {
        title: "Account Management",
        href: "/deshboard/Provider-deshboard/account",
        icon: User,
        description: "Manage your profile",
    },
];

export const customerRoutes: AdminRoute[] = [
    {
        title: "Dashboard",
        href: "/deshboard/Customar-deshboard",
        icon: LayoutDashboard,
        description: "Your customer dashboard",
    },
    {
        title: "My Orders",
        href: "/deshboard/Customar-deshboard/orders",
        icon: ShoppingCart,
        description: "Track your orders",
    },
    {
        title: "Account Management",
        href: "/deshboard/Customar-deshboard/account",
        icon: User,
        description: "Manage your profile",
    },
];
