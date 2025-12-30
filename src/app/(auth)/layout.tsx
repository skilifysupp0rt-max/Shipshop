import Image from 'next/image';
import Link from 'next/link';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-white">
            {/* Left Side - Content/Form */}
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24 w-full lg:w-[480px] xl:w-[550px] z-10 relative bg-white">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div className="mb-10">
                        <Link href="/" className="inline-block">
                            <span className="text-3xl font-bold tracking-tighter text-black">
                                L U X E
                            </span>
                        </Link>
                    </div>
                    {children}

                    <div className="mt-10 border-t border-gray-100 pt-6">
                        <p className="text-xs text-center text-gray-500">
                            &copy; 2024 LUXE Platform. All rights reserved. <br />
                            <Link href="#" className="underline">Privacy Policy</Link> &middot; <Link href="#" className="underline">Terms of Service</Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Brand Image */}
            <div className="hidden lg:block relative w-0 flex-1">
                <Image
                    className="absolute inset-0 h-full w-full object-cover"
                    src="https://images.unsplash.com/photo-1618932260643-2b637028bc06?q=80&w=1964&auto=format&fit=crop"
                    alt="Premium Fashion"
                    fill
                    priority
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-0 left-0 right-0 p-12 text-white bg-gradient-to-t from-black/80 to-transparent">
                    <blockquote className="max-w-xl">
                        <p className="text-xl font-medium mb-4">"Fashion is part of the daily air and it does not change all the time, with all the events. You can even see the approaching of a revolution in clothes."</p>
                        <footer className="text-sm font-bold tracking-widest uppercase opacity-80">— Diana Vreeland</footer>
                    </blockquote>
                </div>
            </div>
        </div>
    );
}
