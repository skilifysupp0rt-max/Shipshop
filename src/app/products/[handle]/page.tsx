import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { mockProducts } from '@/data/mockData';
import AddToCartButton from '@/components/products/AddToCartButton';
import SizeChart from '@/components/products/SizeChart';
import ReviewChart from '@/components/products/ReviewChart';

interface ProductPageProps {
    params: {
        handle: string;
    };
}

export async function generateStaticParams() {
    return mockProducts.map((product) => ({
        handle: product.handle,
    }));
}

export default function ProductPage({ params }: ProductPageProps) {
    const product = mockProducts.find((p) => p.handle === params.handle);

    if (!product) {
        notFound();
    }

    const defaultVariant = product.variants[0];
    const price = defaultVariant?.prices[0]?.amount || 0;

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                    {/* Image Gallery */}
                    <div className="flex flex-col-reverse">
                        <div className="w-full aspect-[3/4] relative overflow-hidden bg-gray-100 rounded-lg">
                            <Image
                                src={product.thumbnail}
                                alt={product.title}
                                fill
                                className="object-cover object-center"
                                priority
                            />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">{product.title}</h1>

                        <div className="mt-3">
                            <h2 className="sr-only">Product information</h2>
                            <p className="text-2xl text-gray-900">${(price / 100).toFixed(2)}</p>
                        </div>

                        <div className="mt-8 border-t border-gray-100 pt-8">
                            <h3 className="sr-only">Description</h3>
                            <div className="text-base text-gray-700 space-y-6">
                                <p>{product.description}</p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <SizeChart />

                            {/* Variants Mock */}
                            <div className="mb-6">
                                <span className="block text-sm font-medium text-gray-700 mb-2">Variants</span>
                                <div className="flex space-x-2">
                                    {product.variants.map(v => (
                                        <button key={v.id} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:border-black focus:outline-none focus:ring-2 focus:ring-black">
                                            {v.title}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-10 flex">
                                <AddToCartButton product={product} variantId={defaultVariant.id} />
                            </div>
                        </div>

                        <ReviewChart />
                    </div>
                </div>
            </div>
        </div>
    );
}
