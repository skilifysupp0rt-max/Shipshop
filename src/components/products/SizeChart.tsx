"use client";

import { useState } from 'react';
import { Ruler, X } from 'lucide-react';

const SizeChart = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors underline decoration-gray-300 underline-offset-4 mb-4"
            >
                <Ruler className="w-4 h-4" /> Size Guide
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
                    <div className="relative bg-white rounded-2xl p-6 w-full max-w-2xl shadow-2xl animate-in zoom-in-95 duration-200">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-xl font-bold mb-6">Size Guide</h3>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
                                    <tr>
                                        <th className="px-6 py-3">Size</th>
                                        <th className="px-6 py-3">Chest (in)</th>
                                        <th className="px-6 py-3">Waist (in)</th>
                                        <th className="px-6 py-3">Hips (in)</th>
                                        <th className="px-6 py-3">Length (in)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">S</td>
                                        <td className="px-6 py-4">36-38</td>
                                        <td className="px-6 py-4">28-30</td>
                                        <td className="px-6 py-4">36-38</td>
                                        <td className="px-6 py-4">27</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">M</td>
                                        <td className="px-6 py-4">38-40</td>
                                        <td className="px-6 py-4">30-32</td>
                                        <td className="px-6 py-4">38-40</td>
                                        <td className="px-6 py-4">28</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">L</td>
                                        <td className="px-6 py-4">40-42</td>
                                        <td className="px-6 py-4">32-34</td>
                                        <td className="px-6 py-4">40-42</td>
                                        <td className="px-6 py-4">29</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">XL</td>
                                        <td className="px-6 py-4">42-44</td>
                                        <td className="px-6 py-4">34-36</td>
                                        <td className="px-6 py-4">42-44</td>
                                        <td className="px-6 py-4">30</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="mt-4 text-xs text-gray-500">
                            * Measurements are in inches. Fits may vary by style and personal preference.
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};

export default SizeChart;
