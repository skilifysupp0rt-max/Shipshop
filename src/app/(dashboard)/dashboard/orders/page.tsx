"use client";

import { mockOrders } from "@/data/mockUser";
import Link from "next/link";
import { Package, ChevronRight, Filter } from "lucide-react";

export default function OrdersPage() {
    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
                    <p className="text-gray-500">Manage and track your recent purchases.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    <Filter className="w-4 h-4" />
                    Filter
                </button>
            </div>

            <div className="space-y-6">
                {mockOrders.map((order) => (
                    <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100 bg-gray-50/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex gap-8 text-sm">
                                <div>
                                    <div className="text-gray-500 mb-1">Order Placed</div>
                                    <div className="font-medium text-gray-900">{new Date(order.date).toLocaleDateString()}</div>
                                </div>
                                <div>
                                    <div className="text-gray-500 mb-1">Total</div>
                                    <div className="font-medium text-gray-900">${(order.total / 100).toFixed(2)}</div>
                                </div>
                                <div>
                                    <div className="text-gray-500 mb-1">Order #</div>
                                    <div className="font-medium text-gray-900">{order.displayId}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Link href={`/dashboard/orders/${order.id}`} className="text-sm font-medium text-black hover:underline px-4 py-2 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                                    View Order
                                </Link>
                                <Link href="#" className="hidden sm:inline-block text-sm font-medium text-black hover:underline px-4 py-2 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                                    Invoice
                                </Link>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="mb-6">
                                <h3 className="font-bold flex items-center gap-2 mb-1">
                                    <div className={`w-2.5 h-2.5 rounded-full ${order.status === 'delivered' ? 'bg-green-500' : 'bg-blue-500'}`} />
                                    <span className="capitalize">{order.status}</span>
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {order.status === 'delivered' ? 'Package was left at front door.' : 'Your order is being processed.'}
                                </p>
                            </div>

                            {order.items.map((item) => (
                                <div key={item.id} className="flex gap-4 mb-4 last:mb-0">
                                    <div className="relative w-20 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                        <img src={item.product.thumbnail} alt={item.product.title} className="object-cover w-full h-full" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="font-bold text-base">{item.product.title}</h4>
                                                <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                                            </div>
                                            <p className="font-bold">${(item.price / 100).toFixed(2)}</p>
                                        </div>
                                        <div className="mt-4">
                                            <button className="text-sm font-medium text-black hover:text-blue-600 transition-colors">
                                                Buy it again
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
