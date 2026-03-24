"use client";

import { useToast } from "@/context/toast-context";
import { userService } from "@/services";
import { useAuthStore } from "@/store";
import { Camera, Loader2, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function ProfilePage() {
    const { user, fetchUser } = useAuthStore();
    const { addToast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        phone: user?.phone || "",
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                email: user.email || "",
                phone: user.phone || "",
            });
            if (user.image) {
                setImagePreview(user.image);
            }
        }
    }, [user]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith("image/")) {
                addToast("Please select a valid image file", "error");
                return;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                addToast("Image size must be less than 5MB", "error");
                return;
            }

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageUpload = async () => {
        const file = fileInputRef.current?.files?.[0];
        if (!file || !user) return;

        setUploading(true);
        try {
            await userService.update(user.id, { image: file });

            addToast("Image uploaded successfully", "success");
            await fetchUser();
        } catch (error) {
            console.error("Error uploading image:", error);
            addToast("Failed to upload image", "error");
        } finally {
            setUploading(false);
        }
    };

    const handleRemoveImage = async () => {
        if (!user) return;

        try {
            setUploading(true);
            await userService.removePhoto(user.id);

            setImagePreview(null);
            addToast("Image removed successfully", "success");
            await fetchUser();
        } catch (error) {
            console.error("Error removing image:", error);
            addToast("Failed to remove image", "error");
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        // Validate form
        if (!formData.name.trim()) {
            addToast("Name is required", "error");
            return;
        }

        if (
            formData.phone &&
            !/^\d{10,}$/.test(formData.phone.replace(/\D/g, ""))
        ) {
            addToast("Please enter a valid phone number", "error");
            return;
        }

        setLoading(true);
        try {
            const selectedImage = fileInputRef.current?.files?.[0];

            await userService.update(user.id, {
                name: formData.name,
                phone: formData.phone || undefined,
                image: selectedImage,
            });

            await fetchUser();
            addToast("Profile updated successfully!", "success");
        } catch (error) {
            console.error("Error updating profile:", error);
            addToast("Failed to update profile. Please try again.", "error");
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-12">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-xl text-gray-600 dark:text-gray-400">
                        Please sign in to view your profile
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-12">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                            My Profile
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Manage your account information and preferences
                        </p>
                    </div>

                    {/* Profile Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-lg p-8 md:p-10">
                        {/* Profile Picture Section */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                Profile Picture
                            </h2>
                            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                                {/* Image Preview */}
                                <div className="flex-shrink-0">
                                    <div className="w-32 h-32 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center overflow-hidden shadow-lg border-4 border-white dark:border-slate-800 relative">
                                        {imagePreview ? (
                                            <img
                                                src={imagePreview}
                                                alt="Profile"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <User className="w-16 h-16 text-white" />
                                        )}
                                    </div>
                                </div>

                                {/* Upload Controls */}
                                <div className="flex-1">
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageSelect}
                                        className="hidden"
                                    />

                                    {!imagePreview && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors mb-3"
                                        >
                                            <Camera className="w-5 h-5" />
                                            Upload Photo
                                        </button>
                                    )}

                                    {imagePreview && (
                                        <div className="space-y-3">
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                Preview your new photo:
                                            </p>
                                            <div className="flex gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        fileInputRef.current?.click()
                                                    }
                                                    className="flex-1 px-4 py-2 bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
                                                >
                                                    Change Photo
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setImagePreview(null);
                                                        if (
                                                            fileInputRef.current
                                                        ) {
                                                            fileInputRef.current.value =
                                                                "";
                                                        }
                                                    }}
                                                    className="px-4 py-2 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </div>
                                            {user.image && (
                                                <button
                                                    type="button"
                                                    onClick={handleRemoveImage}
                                                    disabled={uploading}
                                                    className="w-full px-4 py-2 border border-red-300 dark:border-red-600 text-red-700 dark:text-red-400 rounded-lg font-semibold hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors disabled:opacity-50"
                                                >
                                                    {uploading ? (
                                                        <span className="flex items-center justify-center gap-2">
                                                            <Loader2 className="w-4 h-4 animate-spin" />
                                                            Removing...
                                                        </span>
                                                    ) : (
                                                        "Remove Current Photo"
                                                    )}
                                                </button>
                                            )}
                                        </div>
                                    )}

                                    {imagePreview && (
                                        <button
                                            type="button"
                                            onClick={handleImageUpload}
                                            disabled={uploading}
                                            className="w-full md:w-auto px-6 py-3 bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 mt-3"
                                        >
                                            {uploading ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    Uploading...
                                                </>
                                            ) : (
                                                "Save Photo"
                                            )}
                                        </button>
                                    )}

                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-4">
                                        Supported formats: JPG, PNG, GIF (Max
                                        5MB)
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-gray-200 dark:border-slate-700 my-8"></div>

                        {/* Personal Information Form */}
                        <form onSubmit={handleSubmit}>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                Personal Information
                            </h2>

                            {/* Name Field */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                    Full Name{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                />
                            </div>

                            {/* Email Field (Read-only) */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    disabled
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 cursor-not-allowed"
                                />
                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                    Email address cannot be changed
                                </p>
                            </div>

                            {/* Phone Field */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="Enter your phone number (10+ digits)"
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                />
                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                    Optional - for delivery updates
                                </p>
                            </div>

                            {/* User Role Display */}
                            <div className="mb-8">
                                <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                    Account Type
                                </label>
                                <div className="px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-800">
                                    <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200">
                                        {user.role}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                    Account type cannot be changed
                                </p>
                            </div>

                            {/* Account Metadata */}
                            <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                                <div>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                        Member Since
                                    </p>
                                    <p className="font-semibold text-gray-900 dark:text-white">
                                        {new Date(
                                            user.createdAt,
                                        ).toLocaleDateString()}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                        Last Updated
                                    </p>
                                    <p className="font-semibold text-gray-900 dark:text-white">
                                        {new Date(
                                            user.updatedAt,
                                        ).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Saving Changes...
                                    </>
                                ) : (
                                    "Save Profile Changes"
                                )}
                            </button>
                        </form>

                        {/* Info Box */}
                        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-lg">
                            <p className="text-sm text-blue-800 dark:text-blue-200">
                                <span className="font-semibold">💡 Tip:</span>{" "}
                                Update your profile information to ensure
                                accurate delivery of your orders.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
