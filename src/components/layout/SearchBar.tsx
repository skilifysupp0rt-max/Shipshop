"use client";

import { useState, useRef, useEffect } from 'react';
import { Search, X, Loader2, Filter } from 'lucide-react';
import { mockProducts } from '@/data/mockData';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [results, setResults] = useState(mockProducts);
    const [isLoading, setIsLoading] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const search = async () => {
            setIsLoading(true);
            await new Promise(resolve => setTimeout(resolve, 300));

            const filtered = mockProducts.filter(p =>
                p.title.toLowerCase().includes(query.toLowerCase()) ||
                p.description.toLowerCase().includes(query.toLowerCase())
            );
            setResults(filtered);
            setIsLoading(false);
        };

        if (query.length > 0) {
            search();
            setIsOpen(true);
        } else {
            setIsOpen(false);
        }
    }, [query]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query) {
            setIsOpen(false);
            console.log(`Searching for: ${query}`);
        }
    };

    return (
        <div ref={containerRef} className="relative flex-1 w-full">
            <form onSubmit={handleSearch} className="relative transition-all duration-300">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-12 py-2.5 border border-gray-200 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:bg-white focus:ring-1 focus:ring-black focus:border-black sm:text-sm transition-all shadow-sm focus:shadow-md"
                    placeholder="Search for products..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query.length > 0 && setIsOpen(true)}
                />

                {/* Filter Button */}
                <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                    <button type="button" className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-100 rounded-md transition-colors" title="Filter Search">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>

                {query && (
                    <button
                        type="button"
                        onClick={() => { setQuery(''); setIsOpen(false); }}
                        className="absolute inset-y-0 right-10 pr-2 flex items-center"
                    >
                        <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                    </button>
                )}
            </form>

            {/* Results Dropdown */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                    {isLoading ? (
                        <div className="p-4 flex justify-center">
                            <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
                        </div>
                    ) : results.length > 0 ? (
                        <div>
                            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Products
                            </div>
                            <ul className="divide-y divide-gray-100">
                                {results.slice(0, 5).map((product) => (
                                    <li key={product.id}>
                                        <Link
                                            href={`/products/${product.handle}`}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
                                        >
                                            <div className="relative h-12 w-12 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                                                <Image src={product.thumbnail} alt={product.title} fill className="object-cover" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-900">{product.title}</h4>
                                                <p className="text-sm text-gray-500">
                                                    ${(product.variants[0].prices[0].amount / 100).toFixed(2)}
                                                </p>
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            {results.length > 5 && (
                                <div className="p-3 text-center border-t border-gray-100">
                                    <span className="text-sm font-medium text-black hover:underline cursor-pointer">
                                        View all {results.length} results
                                    </span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="p-8 text-center text-gray-500 text-sm">
                            No results found for "{query}"
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
