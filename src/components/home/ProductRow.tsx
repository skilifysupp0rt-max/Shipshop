import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../products/ProductCard';
import { Product } from '@/types';
import Image from 'next/image';

interface PromoCard {
    title: string;
    subtitle: string;
    image: string;
    color: string;
}

interface ProductRowProps {
    title: string;
    linkHref: string;
    linkText?: string;
    products: Product[];
    banner?: string;
    promos?: PromoCard[]; // New Prop for the 3 highlight cards
}

export default function ProductRow({ title, linkHref, linkText = "View All", products, banner, promos }: ProductRowProps) {
    return (
        <div className="py-12 border-b border-gray-100 first:pt-8 last:border-0 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl md:text-3xl font-bold text-gray-900 tracking-tight">{title}</h2>
                    <Link href={linkHref} className="flex items-center text-sm font-medium text-black hover:text-gray-600 transition-colors bg-gray-100 px-4 py-2 rounded-full">
                        {linkText} <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </div>

                <div className="relative group/slider">
                    <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory scroll-smooth">

                        {/* 1. Main Banner (Flash Sale Style) */}
                        {banner && (
                            <div className="min-w-[260px] md:min-w-[300px] h-full min-h-[380px] bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8 flex flex-col justify-center items-start text-red-900 shrink-0 snap-start shadow-sm border border-red-100">
                                <span className="text-5xl font-black mb-4 opacity-20">%</span>
                                <h3 className="text-3xl font-extrabold leading-tight mb-2 tracking-tight">{banner}</h3>
                                <p className="text-sm text-red-700/80 mb-8 font-medium">Limited time offer on selected items.</p>
                                <button className="mt-auto px-8 py-3 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-200">
                                    Shop Now
                                </button>
                            </div>
                        )}

                        {/* 2. Three Promo Cards (If provided) */}
                        {promos && promos.map((promo, idx) => (
                            <div key={idx} className="relative min-w-[220px] md:min-w-[240px] h-[380px] rounded-2xl overflow-hidden shrink-0 snap-start shadow-sm border border-gray-100 group/card">
                                <Image src={promo.image} alt={promo.title} fill className="object-cover transition-transform duration-700 group-hover/card:scale-110" />
                                <div className={`absolute inset-0 bg-gradient-to-t ${promo.color} to-transparent opacity-90`} />
                                <div className="absolute bottom-0 left-0 p-6 text-white">
                                    <p className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80">{promo.subtitle}</p>
                                    <h4 className="text-xl font-bold leading-tight mb-4">{promo.title}</h4>
                                    <span className="text-sm border-b border-white pb-0.5">Shop Now</span>
                                </div>
                            </div>
                        ))}

                        {/* 3. Product Cards */}
                        {products.map((product) => (
                            <div key={product.id} className="min-w-[220px] md:min-w-[260px] snap-start">
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>

                    <div className="absolute right-0 top-0 bottom-6 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none md:block hidden opacity-0 group-hover/slider:opacity-100 transition-opacity" />
                </div>
            </div>
        </div>
    );
}
