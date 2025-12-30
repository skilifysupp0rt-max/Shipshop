"use client";

import Image from 'next/image';

const brands = [
    { name: 'Nike', logo: '/images/brands/nike.png' }, // Placeholder paths, will use text for now if images missing
    { name: 'Adidas', logo: '/images/brands/adidas.png' },
    { name: 'Zara', logo: '/images/brands/zara.png' },
    { name: 'H&M', logo: '/images/brands/hm.png' },
    { name: 'Gucci', logo: '/images/brands/gucci.png' },
    { name: 'Puma', logo: '/images/brands/puma.png' },
    { name: 'Samsung', logo: '/images/brands/samsung.png' },
    { name: 'Apple', logo: '/images/brands/apple.png' },
];

export default function BrandSlider() {
    return (
        <div className="bg-white py-12 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Trusted by Global Brands</h3>
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Using Text Placeholders for now to avoid broken images, but styled like logos */}
                    {brands.map((brand) => (
                        <div key={brand.name} className="text-2xl md:text-3xl font-black text-gray-300 hover:text-black cursor-pointer transition-colors select-none">
                            {brand.name}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
