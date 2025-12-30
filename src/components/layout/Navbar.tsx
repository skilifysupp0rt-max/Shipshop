"use client";

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingBag, User, Globe, Wallet, Menu } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import SearchBar from './SearchBar';
import Sidebar from './Sidebar';

export default function Navbar() {
    const { cartCount, toggleCart } = useCart();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm h-[72px]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                    <div className="flex items-center justify-between h-full gap-4">

                        {/* 1. Logo & Sidebar Toggle */}
                        <div className="flex items-center gap-4 flex-shrink-0">
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                            <Link href="/" className="flex items-center gap-2 group">
                                <div className="px-3 py-1 bg-gradient-to-r from-blue-600 to-black rounded-lg flex items-center justify-center text-white font-bold text-xl transition-all shadow-md group-hover:shadow-lg">
                                    ShipShop
                                </div>
                            </Link>
                        </div>

                        {/* 2. Search Bar (Central & Dominant) */}
                        <div className="flex-1 max-w-2xl mx-2 md:mx-8">
                            <SearchBar />
                        </div>

                        {/* 3. Actions (Lang, Wallet, Profile, Cart) */}
                        <div className="flexItems-center gap-1 sm:gap-3 flex-shrink-0 flex">

                            {/* Language */}
                            <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors hidden sm:flex items-center gap-1" title="Change Language">
                                <Globe className="w-5 h-5" />
                                <span className="text-xs font-medium">EN</span>
                            </button>

                            {/* Wallet */}
                            <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors hidden sm:flex items-center gap-1" title="Wallet">
                                <Wallet className="w-5 h-5" />
                                <span className="text-xs font-medium">$0.00</span>
                            </button>

                            {/* Profile */}
                            <Link href="/login" className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors" title="Account">
                                <User className="w-5 h-5" />
                            </Link>

                            {/* Cart */}
                            <button
                                onClick={toggleCart}
                                className="relative p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                                title="Cart"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                {cartCount > 0 && (
                                    <span className="absolute top-0 right-0 w-4 h-4 bg-red-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full ring-2 ring-white">
                                        {cartCount}
                                    </span>
                                )}
                            </button>
                        </div>

                    </div>
                </div>
            </nav>
        </>
    );
}
