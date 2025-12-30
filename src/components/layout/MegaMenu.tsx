"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MegaMenuCategory } from "@/data/mockCategories";

interface MegaMenuProps {
    category: MegaMenuCategory | null;
    isOpen: boolean;
    onClose: () => void;
}

const MegaMenu = ({ category, isOpen, onClose }: MegaMenuProps) => {
    return (
        <AnimatePresence>
            {isOpen && category && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full w-full bg-white border-b border-gray-100 shadow-xl z-50 overflow-hidden"
                    onMouseEnter={() => { }}
                    onMouseLeave={onClose}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="grid grid-cols-12 gap-8">
                            {/* Categories Columns */}
                            <div className="col-span-8 grid grid-cols-3 gap-8">
                                {category.columns.map((column, idx) => (
                                    <div key={idx}>
                                        <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                                            {column.title}
                                        </h3>
                                        <ul className="space-y-3">
                                            {column.items.map((item) => (
                                                <li key={item.id}>
                                                    <Link
                                                        href={item.href}
                                                        className="text-sm text-gray-500 hover:text-black hover:translate-x-1 transition-all inline-block"
                                                        onClick={onClose}
                                                    >
                                                        {item.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            {/* Featured Image */}
                            <div className="col-span-4">
                                <Link href={category.featuredImage.href} className="group relative block aspect-[4/3] rounded-lg overflow-hidden" onClick={onClose}>
                                    <Image
                                        src={category.featuredImage.src}
                                        alt={category.featuredImage.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                                    <div className="absolute bottom-4 left-4 text-white">
                                        <p className="font-bold text-lg">{category.featuredImage.title}</p>
                                        <span className="text-sm underline underline-offset-4 decoration-white/60 group-hover:decoration-white transition-all">Shop Now</span>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MegaMenu;
