"use client";

import { Star } from 'lucide-react';

const ReviewChart = () => {
    return (
        <div className="py-8 border-t border-gray-100 mt-8">
            <h3 className="text-lg font-bold mb-6">Customer Reviews</h3>

            <div className="flex items-center gap-8 mb-6">
                <div className="text-center">
                    <div className="text-5xl font-bold tracking-tighter">4.9</div>
                    <div className="flex gap-1 text-black mt-2 justify-center">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-black" />)}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Based on 128 reviews</p>
                </div>

                <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((rating, i) => (
                        <div key={rating} className="flex items-center gap-3 text-xs">
                            <span className="w-3">{rating}</span>
                            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-black rounded-full"
                                    style={{ width: i === 0 ? '85%' : i === 1 ? '10%' : '2%' }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReviewChart;
