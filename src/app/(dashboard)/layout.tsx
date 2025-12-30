import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Image from "next/image";
import { mockUser } from "@/data/mockUser";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex bg-gray-50 min-h-screen pt-16">
            {/* Sidebar - Desktop */}
            <div className="fixed inset-y-0 pt-16 z-20 hidden lg:block">
                <DashboardSidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 lg:pl-64">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Mobile Header (Simplified) */}
                    <div className="flex items-center gap-4 mb-8 lg:hidden">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden">
                            <Image src={mockUser.avatar || ''} alt="User" fill className="object-cover" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">Hi, {mockUser.firstName}</h1>
                        </div>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
