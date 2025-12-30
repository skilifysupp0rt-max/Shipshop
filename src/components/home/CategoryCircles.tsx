import Link from 'next/link';
import Image from 'next/image';

const categories = [
    { id: 'flash', name: 'Flash Sale', image: '/images/products/acc-watch-gold.jpg', href: '/collections/all', highlight: true },
    { id: 'men', name: 'Men', image: '/images/products/men-tee-black.jpg', href: '/collections/men' },
    { id: 'women', name: 'Women', image: '/images/products/women-dress-red.jpg', href: '/collections/women' },
    { id: 'kids', name: 'Kids', image: '/images/products/kids-toys-car.jpg', href: '/collections/kids' },
    { id: 'shoes', name: 'Shoes', image: '/images/products/men-sneakers-white.jpg', href: '/collections/men' },
    { id: 'bags', name: 'Bags', image: '/images/products/acc-bag-leather.jpg', href: '/collections/accessories' },
    { id: 'watches', name: 'Watches', image: '/images/products/acc-watch-gold.jpg', href: '/collections/accessories' },
    { id: 'beauty', name: 'Beauty', image: '/images/products/women-white-top.jpg', href: '/collections/women' },
    { id: 'toys', name: 'Toys', image: '/images/products/kids-lego.jpg', href: '/collections/kids' },
    { id: 'sports', name: 'Sports', image: '/images/products/men-shorts.jpg', href: '/collections/men' },
    { id: 'tech', name: 'Tech', image: '/images/products/acc-headphones.jpg', href: '/collections/accessories' }, // Fallback to acc if image missing
    { id: 'home', name: 'Home', image: '/images/products/women-summer-hat.jpg', href: '/collections/all' },
];

export default function CategoryCircles() {
    return (
        <div className="bg-white py-8 border-b border-gray-100 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex gap-4 md:gap-8 overflow-x-auto scrollbar-hide pb-2 px-2 snap-x">
                    {categories.map((cat) => (
                        <Link key={cat.id} href={cat.href} className="flex flex-col items-center gap-3 min-w-[85px] group snap-start">
                            <div className={`relative w-[85px] h-[85px] rounded-full overflow-hidden p-1 transition-all duration-300 ${cat.highlight
                                    ? 'bg-gradient-to-tr from-yellow-400 to-red-500 animate-pulse'
                                    : 'bg-gradient-to-tr from-gray-100 to-gray-300 group-hover:from-black group-hover:to-gray-800'
                                }`}>
                                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white bg-white">
                                    <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                            </div>
                            <span className={`text-xs font-bold whitespace-nowrap ${cat.highlight ? 'text-red-600' : 'text-gray-700 group-hover:text-black'}`}>
                                {cat.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
