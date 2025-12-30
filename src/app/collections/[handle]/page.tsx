import { mockProducts } from '@/data/mockData';
import ProductCard from '@/components/products/ProductCard';
import { notFound } from 'next/navigation';

interface CollectionPageProps {
    params: {
        handle: string;
    };
}

export async function generateStaticParams() {
    return [
        { handle: 'men' },
        { handle: 'women' },
        { handle: 'kids' },
        { handle: 'accessories' },
    ];
}

export default function CollectionPage({ params }: CollectionPageProps) {
    const category = params.handle;
    const products = mockProducts.filter((p) => p.category === category);

    if (products.length === 0 && !['men', 'women', 'kids', 'accessories'].includes(category)) {
        // In a real app we might handle empty categories efficiently, but here we 404 relevant to our strict portals.
        notFound();
    }

    const title = category.charAt(0).toUpperCase() + category.slice(1);

    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="bg-gray-50 py-16 mb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-4">{title} Collection</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">Explore our latest arrivals and premium essentials selected just for you.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                {products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 text-gray-500">
                        <p className="text-xl">No products found in this collection.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
