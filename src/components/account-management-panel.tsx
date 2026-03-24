"use client";

import { userService } from "@/services";
import { useAuthStore } from "@/store";
import {
    Loader2,
    Camera,
    Mail,
    ShieldCheck,
    CalendarDays,
    User,
    Heart,
} from "lucide-react";
import { useEffect, useState } from "react";

export function AccountManagementPanel() {
    const { user, fetchUser } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        image: null as File | null,
    });

    // Fallback logic: User Image -> Placeholder
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                phone: user.phone || "",
                image: null,
            });
            // Priority: Existing user image or null
            setPreview(user.image || null);
        }
    }, [user]);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!user) return;
        setLoading(true);

        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("phone", formData.phone || "");
            if (formData.image) data.append("image", formData.image);

            await userService.update(user.id, data);
            await fetchUser();
            // toast.success("Profile updated!");
        } catch (error) {
            console.error(error);
            // toast.error("Failed to update profile");
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="rounded-2xl border-2 border-dashed p-12 text-center text-muted-foreground">
                <p className="text-lg">
                    Please sign in to manage your account.
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto rounded-3xl border bg-card shadow-lg overflow-hidden">
            {/* Soft Header */}
            <div className="bg-orange-50/50 dark:bg-orange-950/10 p-8 border-b">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30">
                        <Heart className="h-6 w-6 fill-current" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground">
                            Account Settings
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Customize your profile and contact info.
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-8 space-y-8">
                {/* Profile Image Section */}
                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="relative group">
                        <div className="h-28 w-28 rounded-2xl overflow-hidden ring-4 ring-background shadow-xl bg-muted flex items-center justify-center">
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User className="h-12 w-12 text-muted-foreground/40" />
                            )}
                        </div>
                        <label className="absolute -bottom-2 -right-2 p-2 bg-primary text-primary-foreground rounded-xl cursor-pointer hover:scale-105 transition-transform shadow-lg border-2 border-background">
                            <Camera className="h-5 w-5" />
                            <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setFormData((prev) => ({
                                            ...prev,
                                            image: file,
                                        }));
                                        setPreview(URL.createObjectURL(file));
                                    }
                                }}
                            />
                        </label>
                    </div>
                    <div className="text-center sm:text-left">
                        <h3 className="font-bold text-lg">Profile Photo</h3>
                        <p className="text-sm text-muted-foreground">
                            This is how other foodies will see you.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-foreground/80">
                            Display Name
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    name: e.target.value,
                                }))
                            }
                            className="input input-bordered w-full focus:border-orange-400 focus:ring-orange-400/20"
                            placeholder="Your name"
                            required
                        />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {/* Phone */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-foreground/80">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        phone: e.target.value,
                                    }))
                                }
                                className="input input-bordered w-full focus:border-orange-400"
                                placeholder="Contact number"
                            />
                        </div>

                        {/* Email - Disabled */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-foreground/80 flex items-center gap-1">
                                <Mail className="h-3.5 w-3.5" /> Email
                            </label>
                            <input
                                type="email"
                                value={user.email}
                                disabled
                                className="input input-bordered w-full bg-muted/40 text-muted-foreground cursor-not-allowed"
                            />
                        </div>
                    </div>

                    <hr className="my-2 border-muted" />

                    {/* Account Stats / Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col p-4 rounded-2xl border bg-muted/10">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-1 flex items-center gap-1">
                                <ShieldCheck className="h-3 w-3" /> Account Type
                            </span>
                            <span className="font-semibold text-sm capitalize">
                                {user.role}
                            </span>
                        </div>
                        <div className="flex flex-col p-4 rounded-2xl border bg-muted/10">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-1 flex items-center gap-1">
                                <CalendarDays className="h-3 w-3" /> Member
                                Since
                            </span>
                            <span className="font-semibold text-sm">
                                {new Date(user.createdAt).toLocaleDateString(
                                    undefined,
                                    { month: "short", year: "numeric" },
                                )}
                            </span>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        className="btn btn-primary w-full h-12 text-base font-bold rounded-2xl shadow-lg transition-all active:scale-[0.98]"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <div className="flex items-center gap-2">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                <span>Updating...</span>
                            </div>
                        ) : (
                            "Update Profile"
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
