"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const posts = [
    {
        id: 1,
        title: "Top 10 Streetwear Trends for 2024",
        excerpt: "Discover the styles dominating the urban fashion scene this year, from oversized fits to retro revivals.",
        image: "/images/products/men-streetwear.jpg",
        date: "Dec 28, 2024",
        category: "Fashion Trends"
    },
    {
        id: 2,
        title: "How to Scale Your Dropshipping Business",
        excerpt: "Expert tips on inventory management, marketing strategies, and customer retention for e-commerce growth.",
        image: "/images/products/acc-bag-travel.jpg",
        date: "Dec 25, 2024",
        category: "Business Guide"
    },
    {
        id: 3,
        title: "Sustainable Fashion: Why It Matters",
        excerpt: "Learn about the shift towards eco-friendly materials and how you can make more conscious buying choices.",
        image: "/images/products/women-white-top.jpg",
        date: "Dec 20, 2024",
        category: "Sustainability"
    }
];

export default function BlogSnippets() {
    return (
        <div className="bg-white py-16 md:py-24 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">Latest Insights</h2>
                    <Link href="/blog" className="text-blue-600 font-medium hover:text-blue-800 flex items-center gap-2">
                        View All Articles <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <Link key={post.id} href="#" className="group">
                            <div className="relative h-64 rounded-xl overflow-hidden mb-6">
                                <Image src={post.image} alt={post.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-black">
                                    {post.category}
                                </div>
                            </div>
                            <div className="text-sm text-gray-500 mb-2">{post.date}</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                                {post.title}
                            </h3>
                            <p className="text-gray-600 line-clamp-2">
                                {post.excerpt}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
