"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, TrendingUp, Truck, ShieldCheck } from "lucide-react";

const slides = [
    {
        id: 1,
        image: "/images/products/men-streetwear.jpg",
        title: "Wholesale & Dropshipping",
        subtitle: "Start your business with unbeatable prices and premium quality products.",
        cta: "Join Now",
        link: "/register",
        color: "bg-blue-600"
    },
    {
        id: 2,
        image: "/images/products/women-dress-red.jpg",
        title: "Global Market Trends",
        subtitle: "Access the hottest selling items across the globe. We ship everywhere.",
        cta: "Explore Trends",
        link: "/collections/all",
        color: "bg-emerald-600"
    },
    {
        id: 3,
        image: "/images/products/acc-bag-travel.jpg",
        title: "Secure & Fast Delivery",
        subtitle: "Reliable logistics partner for your e-commerce growth.",
        cta: "Learn More",
        link: "/about",
        color: "bg-indigo-600"
    }
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-full overflow-hidden bg-gray-900 group">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                >
                    <Image
                        src={slides[current].image}
                        alt={slides[current].title}
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                <motion.div
                    key={`text-${current}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-2xl"
                >
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white mb-4 ${slides[current].color}`}>
                        <TrendingUp className="w-3 h-3" /> {slides[current].title}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        {slides[current].title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-8 font-light">
                        {slides[current].subtitle}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            href={slides[current].link}
                            className={`flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold transition-transform hover:scale-105 ${slides[current].color}`}
                        >
                            {slides[current].cta} <ArrowRight className="w-5 h-5" />
                        </Link>
                        <button className="px-8 py-4 rounded-full bg-white/10 text-white font-bold backdrop-blur-sm hover:bg-white/20 transition-colors border border-white/20">
                            View Catalog
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Trust Badges Floating */}
            <div className="absolute bottom-8 right-8 hidden lg:flex gap-6">
                <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">
                    <Truck className="w-8 h-8 text-blue-400" />
                    <div>
                        <div className="text-white font-bold text-sm">Global Shipping</div>
                        <div className="text-gray-400 text-xs">Fast & Tracked</div>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">
                    <ShieldCheck className="w-8 h-8 text-emerald-400" />
                    <div>
                        <div className="text-white font-bold text-sm">Secure Payment</div>
                        <div className="text-gray-400 text-xs">100% Protected</div>
                    </div>
                </div>
            </div>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${current === idx ? "w-8 bg-white" : "bg-white/50 hover:bg-white/80"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
