"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '@/types';

interface CartItem extends Product {
    quantity: number;
    selectedVariantId: string;
}

interface CartContextType {
    cart: CartItem[];
    addItem: (product: Product, variantId: string) => void;
    removeItem: (itemId: string, variantId: string) => void;
    toggleCart: () => void;
    isCartOpen: boolean;
    cartCount: number;
    cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                setCart(JSON.parse(savedCart));
            } catch (e) {
                console.error('Failed to parse cart', e);
            }
        }
    }, []);

    useEffect(() => {
        if (isMounted) {
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }, [cart, isMounted]);

    const addItem = (product: Product, variantId: string) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id && item.selectedVariantId === variantId);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id && item.selectedVariantId === variantId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1, selectedVariantId: variantId }];
        });
        setIsCartOpen(true);
    };

    const removeItem = (itemId: string, variantId: string) => {
        setCart((prev) => prev.filter((item) => !(item.id === itemId && item.selectedVariantId === variantId)));
    };

    const toggleCart = () => setIsCartOpen(!isCartOpen);

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const cartTotal = cart.reduce((acc, item) => {
        const variant = item.variants.find(v => v.id === item.selectedVariantId) || item.variants[0];
        const price = variant?.prices[0]?.amount || 0;
        return acc + price * item.quantity;
    }, 0);

    return (
        <CartContext.Provider value={{ cart, addItem, removeItem, toggleCart, isCartOpen, cartCount, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
