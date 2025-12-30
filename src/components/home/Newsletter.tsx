"use client";

import { Mail } from 'lucide-react';

export default function Newsletter() {
    return (
        <div className="bg-gray-900 py-16 md:py-24 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-gray-800 blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-900 blur-3xl opacity-30"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm">
                    <Mail className="w-6 h-6 text-white" />
                </div>

                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                    Join our Wholesale Network
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-10">
                    Get exclusive access to flash deals, new arrivals, and dropshipping insights delivered directly to your inbox.
                </p>

                <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all"
                    />
                    <button
                        type="button"
                        className="px-8 py-4 bg-white text-gray-900 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl hover:scale-105 transform duration-200"
                    >
                        Subscribe
                    </button>
                </form>

                <p className="mt-6 text-sm text-gray-500">
                    No spam, unsubscribe at any time. Read our <a href="#" className="underline hover:text-white">Privacy Policy</a>.
                </p>
            </div>
        </div>
    );
}
