"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, ChevronRight, User, Wallet, Package, Heart, Clock, Shield, Menu as MenuIcon, Shirt, Watch, Baby, Smartphone, Home as HomeIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
    {
        title: "Categories",
        items: [
            { name: "Men's Fashion", href: "/collections/men", icon: Shirt },
            { name: "Women's Fashion", href: "/collections/women", icon: Shirt }, // Reusing icon for simplicity
            { name: "Kids & Toys", href: "/collections/kids", icon: Baby },
            { name: "Accessories", href: "/collections/accessories", icon: Watch },
            { name: "Electronics", href: "/collections/accessories", icon: Smartphone }, // Tech maps to acc for now
            { name: "Home & Living", href: "/collections/all", icon: HomeIcon },
        ]
    },
    {
        title: "My Account",
        items: [
            { name: "My Profile", href: "/profile", icon: User },
            { name: "My Wallet", href: "/wallet", icon: Wallet },
            { name: "My Orders", href: "/orders", icon: Package },
            { name: "Favourites", href: "/wishlist", icon: Heart },
            { name: "Browsing History", href: "/history", icon: Clock },
        ]
    },
    {
        title: "Support",
        items: [
            { name: "Privacy Policy", href: "/privacy", icon: Shield },
        ]
    }
];

export default function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const pathname = usePathname();

    // Close sidebar on route change (mobile mostly)
    useEffect(() => {
        onClose();
    }, [pathname]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
                    />

                    {/* Sidebar Panel */}
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 left-0 bottom-0 w-[300px] bg-white z-[70] shadow-2xl overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                            <span className="text-xl font-bold tracking-tight">Menu</span>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-4 space-y-8">
                            {menuItems.map((section) => (
                                <div key={section.title}>
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-2">
                                        {section.title}
                                    </h3>
                                    <div className="space-y-1">
                                        {section.items.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className={`flex items-center justify-between px-3 py-3 rounded-xl transition-all group ${pathname === item.href
                                                        ? 'bg-black text-white shadow-md'
                                                        : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <item.icon className="w-5 h-5 opacity-70" />
                                                    <span className="font-medium text-sm">{item.name}</span>
                                                </div>
                                                {pathname !== item.href && (
                                                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-400" />
                                                )}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-gray-100 mt-auto">
                            <div className="bg-gray-50 rounded-xl p-4 text-center">
                                <p className="text-xs text-gray-400 mb-2">Need help?</p>
                                <button className="text-xs font-bold text-black border-b border-black pb-0.5 hover:opacity-70">
                                    Contact Support
                                </button>
                            </div>
                        </div>

                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
