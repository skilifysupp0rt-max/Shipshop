"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface MainCategoryCardProps {
    title: string;
    image: string;
    href: string;
    description: string;
    reversed?: boolean;
}

export default function MainCategoryCard({ title, image, href, description, reversed }: MainCategoryCardProps) {
    return (
        <Link href={href} className="block group relative w-full h-[600px] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className={`absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors`} />
            </div>

            {/* Content */}
            <div className={`relative h-full container mx-auto px-6 flex flex-col justify-center ${reversed ? 'items-end text-right' : 'items-start text-left'}`}>
                <div className="max-w-xl">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-6 uppercase tracking-tighter"
                    >
                        {title}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg md:text-xl text-white/90 mb-8 font-light"
                    >
                        {description}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <span className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full text-lg font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors">
                            Explore Collection <ArrowRight className="w-5 h-5" />
                        </span>
                    </motion.div>
                </div>
            </div>
        </Link>
    );
}
