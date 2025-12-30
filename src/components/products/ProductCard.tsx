import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Product } from '@/types';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const [isWishlist, setIsWishlist] = useState(false);

    // Get lowest price
    const lowestPrice = product.variants.reduce((acc, curr) => {
        return curr.prices[0].amount < acc ? curr.prices[0].amount : acc;
    }, product.variants[0]?.prices[0]?.amount || 0);

    return (
        <Link href={`/products/${product.handle}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-xl mb-4">
                <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wider text-black rounded-full">New</span>
                </div>

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Wishlist Button (Heart) */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        setIsWishlist(!isWishlist);
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:scale-110 transition-all z-10 group/heart"
                >
                    <Heart
                        className={`w-4 h-4 transition-colors ${isWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600 group-hover/heart:text-black'}`}
                    />
                </button>

                {/* Quick Add Button (Mock) */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-full bg-white text-black py-3 rounded-full font-medium text-sm hover:bg-black hover:text-white transition-colors">
                        Quick View
                    </button>
                </div>
            </div>
            <div>
                <div className="flex justify-between items-start mb-1">
                    <h3 className="text-base font-medium text-gray-900 group-hover:text-black transition-colors">
                        {product.title}
                    </h3>
                    <p className="text-base font-bold text-gray-900">
                        ${(lowestPrice / 100).toFixed(2)}
                    </p>
                </div>
                <p className="text-sm text-gray-500">
                    {product.variants.length} Variant{product.variants.length > 1 ? 's' : ''}
                </p>
            </div>
        </Link>
    );
};

export default ProductCard;
