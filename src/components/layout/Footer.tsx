import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold tracking-tighter text-black">
                            L U X E
                        </h3>
                        <p className="text-sm text-gray-500 max-w-xs">
                            Elevating everyday essentials with premium materials and minimalist design.
                        </p>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link href="#" className="hover:text-black transition-colors">New Arrivals</Link></li>
                            <li><Link href="#" className="hover:text-black transition-colors">Accessories</Link></li>
                            <li><Link href="#" className="hover:text-black transition-colors">Sale</Link></li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Help</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link href="#" className="hover:text-black transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="#" className="hover:text-black transition-colors">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-black transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Newsletter</h4>
                        <p className="text-sm text-gray-500 mb-4">
                            Subscribe to receive updates, access to exclusive deals, and more.
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 min-w-0 px-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-black transition-colors"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-black text-white px-4 py-2 text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
                            >
                                Sign up
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center bg-white">
                    <p className="text-sm text-gray-400">
                        &copy; {new Date().getFullYear()} LUXE Store. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        {/* Social Icons placeholders */}
                        <div className="w-5 h-5 bg-gray-200 rounded-full" />
                        <div className="w-5 h-5 bg-gray-200 rounded-full" />
                        <div className="w-5 h-5 bg-gray-200 rounded-full" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
