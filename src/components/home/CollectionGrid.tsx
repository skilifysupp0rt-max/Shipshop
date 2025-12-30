import Link from 'next/link';
import Image from 'next/image';
import { mockProducts } from '@/data/mockData';

// Helper to get random image for a category
const getCategoryImage = (term: string) => {
    const p = mockProducts.find(p => p.handle.includes(term) || p.title.toLowerCase().includes(term));
    return p ? p.thumbnail : mockProducts[0].thumbnail;
}

const collections = [
    { title: 'New Arrivals', image: getCategoryImage('tee'), href: '/collections/new' },
    { title: 'Best Sellers', image: getCategoryImage('hoodie'), href: '/collections/best-sellers' },
    { title: 'Men\'s Clothing', image: getCategoryImage('leather'), href: '/collections/men-clothing' },
    { title: 'Women\'s Clothing', image: getCategoryImage('dress'), href: '/collections/women-clothing' },
    { title: 'Streetwear', image: getCategoryImage('streetwear'), href: '/collections/streetwear' },
    { title: 'Formal Wear', image: getCategoryImage('suit'), href: '/collections/formal' },
    { title: 'Shoes & Sneakers', image: getCategoryImage('sneakers'), href: '/collections/shoes' },
    { title: 'Accessories', image: getCategoryImage('watch'), href: '/collections/accessories' },
    { title: 'Kids & Toys', image: getCategoryImage('kids'), href: '/collections/kids' },
    { title: 'Summer Essentials', image: getCategoryImage('shorts'), href: '/collections/summer' },
    { title: 'Denim Shop', image: getCategoryImage('jeans'), href: '/collections/denim' },
    { title: 'Activewear', image: getCategoryImage('heels'), href: '/collections/activewear' },
];

export default function CollectionGrid() {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Shop by Category</h2>
                <Link href="/collections/all" className="text-sm font-medium text-black hover:underline">
                    View all categories
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {collections.map((collection) => (
                    <Link
                        key={collection.title}
                        href={collection.href}
                        className="group relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
                    >
                        <Image
                            src={collection.image}
                            alt={collection.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                        <div className="absolute bottom-4 left-4 text-white">
                            <h3 className="font-bold text-lg">{collection.title}</h3>
                            <span className="text-sm border-b border-transparent group-hover:border-white transition-colors">Explore</span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
