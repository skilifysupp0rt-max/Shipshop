import { Truck, ShieldCheck, RefreshCw, Zap } from 'lucide-react';

const features = [
    {
        icon: Zap,
        title: 'Fast Shipping',
        desc: 'Free delivery on orders over $150',
    },
    {
        icon: ShieldCheck,
        title: 'Secure Payment',
        desc: '100% secure payment processing',
    },
    {
        icon: RefreshCw,
        title: 'Easy Returns',
        desc: '30-day money back guarantee',
    },
    {
        icon: Truck,
        title: 'Order Tracking',
        desc: 'Real-time updates on your delivery',
    },
];

const FeaturesBanner = () => {
    return (
        <section className="bg-gray-50 border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center sm:items-start sm:text-left transition-transform hover:-translate-y-1 duration-300">
                            <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 mb-4">
                                <feature.icon className="w-6 h-6 text-black" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                            <p className="text-sm text-gray-500">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesBanner;
