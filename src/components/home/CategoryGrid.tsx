import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const categories = [
    {
        id: 1,
        title: 'Streetwear',
        image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec66d?q=80&w=1000&auto=format&fit=crop',
        count: '124 Items',
        span: 'col-span-1 md:col-span-2 row-span-2',
    },
    {
        id: 2,
        title: 'Accessories',
        image: 'https://images.unsplash.com/photo-1509319117193-51043f6556f4?q=80&w=1000&auto=format&fit=crop',
        count: '48 Items',
        span: 'col-span-1',
    },
    {
        id: 3,
        title: 'Footwear',
        image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=1000&auto=format&fit=crop',
        count: '86 Items',
        span: 'col-span-1',
    },
];

const CategoryGrid = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-bold tracking-tighter text-black mb-2">Shop by Category</h2>
                    <p className="text-gray-500">Curated collections for every style.</p>
                </div>
                <Link href="#" className="hidden md:flex items-center gap-2 text-sm font-semibold hover:text-gray-600 transition-colors">
                    View all collections <ArrowUpRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                {categories.map((cat) => (
                    <Link
                        key={cat.id}
                        href="#"
                        className={`relative group overflow-hidden rounded-2xl ${cat.span}`}
                    >
                        <Image
                            src={cat.image}
                            alt={cat.title}
                            fill
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                        <div className="absolute bottom-0 left-0 p-8 w-full">
                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <p className="text-white/80 text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    {cat.count}
                                </p>
                                <div className="flex justify-between items-center">
                                    <h3 className="text-3xl font-bold text-white tracking-tight">{cat.title}</h3>
                                    <div className="bg-white text-black p-2 rounded-full opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default CategoryGrid;
