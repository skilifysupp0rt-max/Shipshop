"use client";

import { Star, Quote } from 'lucide-react';

const reviews = [
    {
        id: 1,
        name: "Ahmed Hassan",
        role: "Wholesale Trader",
        content: "The best platform for bulk buying. Prices are unbeatable and delivery is always on time. Highly recommended for any serious merchant.",
        rating: 5,
    },
    {
        id: 2,
        name: "Sarah Jenkins",
        role: "Boutique Owner",
        content: "I source all my shop's inventory from here. The 'Hot Selling' section is a lifesaver for knowing what's trending right now.",
        rating: 5,
    },
    {
        id: 3,
        name: "Michael Chen",
        role: "Dropshipper",
        content: "Seamless integration and fast shipping. My customers are happy, and my margins have improved significantly since switching to this platform.",
        rating: 4,
    }
];

export default function Testimonials() {
    return (
        <div className="bg-gray-50 py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Partners Say</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">Join thousands of satisfied merchants growing their business with us.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review) => (
                        <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
                            <Quote className="absolute top-8 right-8 text-gray-100 w-12 h-12" />
                            <div className="flex gap-1 text-yellow-400 mb-6">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-current" />
                                ))}
                            </div>
                            <p className="text-gray-700 mb-8 relative z-10">"{review.content}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500 text-lg">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                                    <p className="text-sm text-gray-500">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
