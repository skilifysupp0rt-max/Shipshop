"use client";

import { mockUser, mockOrders } from "@/data/mockUser";
import Link from "next/link";
import { Package, Clock, ArrowRight } from "lucide-react";

export default function DashboardPage() {
    const recentOrder = mockOrders[0];

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Overview</h1>
                <p className="text-gray-500">Welcome back, {mockUser.firstName}. Here's what's happening with your account.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                            <Package className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold">{mockOrders.length}</div>
                            <div className="text-sm text-gray-500">Total Orders</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold">1</div>
                            <div className="text-sm text-gray-500">Pending Delivery</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="h-full flex items-center justify-between">
                        <div>
                            <div className="text-lg font-bold">Member Level</div>
                            <div className="text-sm text-gray-500">Gold Tier</div>
                        </div>
                        <div className="text-2xl">🏆</div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold">Recent Orders</h2>
                    <Link href="/dashboard/orders" className="text-sm font-medium text-black hover:underline">
                        View all
                    </Link>
                </div>

                {recentOrder && (
                    <div className="p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <div>
                                <div className="text-sm text-gray-500 mb-1">Order #{recentOrder.displayId}</div>
                                <div className="font-medium">
                                    {new Date(recentOrder.date).toLocaleDateString()} &middot; <span className="capitalize">{recentOrder.status}</span>
                                </div>
                            </div>
                            <div className="text-lg font-bold">
                                ${(recentOrder.total / 100).toFixed(2)}
                            </div>
                        </div>

                        <div className="flex -space-x-2 overflow-hidden mb-6">
                            {recentOrder.items.map((item, i) => (
                                <img
                                    key={i}
                                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                                    src={item.product.thumbnail}
                                    alt={item.product.title}
                                />
                            ))}
                        </div>

                        <div className="flex gap-3">
                            <button className="flex-1 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                                Track Order
                            </button>
                            <button className="flex-1 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                                View Details
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
