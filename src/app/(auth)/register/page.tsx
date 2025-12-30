"use client";

import Link from 'next/link';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Create an account</h2>
        <p className="mt-2 text-sm text-gray-600">
          Join LUXE and experience premium shopping.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
             <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                 <div className="mt-1 relative rounded-md shadow-sm">
                    <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent sm:text-sm placeholder-gray-400"
                    placeholder="John"
                    />
                </div>
            </div>
             <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
                 <div className="mt-1 relative rounded-md shadow-sm">
                    <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent sm:text-sm placeholder-gray-400"
                    placeholder="Doe"
                    />
                </div>
            </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email address
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent sm:text-sm placeholder-gray-400"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
            </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent sm:text-sm placeholder-gray-400"
              placeholder="••••••••"
            />
          </div>
           <p className="mt-1 text-xs text-gray-500">Must be at least 8 characters.</p>
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </button>
        </div>
      </form>
      
       <div className="mt-8 text-center text-sm">
            <span className="text-gray-600">Already have an account? </span>
            <Link href="/login" className="font-bold text-black hover:underline">
                Sign in
            </Link>
       </div>
    </div>
  );
}
