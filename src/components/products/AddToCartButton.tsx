"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import { useState } from "react";

interface AddToCartButtonProps {
    product: Product;
    variantId: string;
}

const AddToCartButton = ({ product, variantId }: AddToCartButtonProps) => {
    const { addItem } = useCart();
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = () => {
        setIsAdding(true);
        addItem(product, variantId);

        // Reset state after a brief delay for feedback effect
        setTimeout(() => {
            setIsAdding(false);
        }, 500);
    };

    return (
        <button
            type="button"
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`flex-1 bg-black border border-transparent rounded-full py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all ${isAdding ? 'scale-95 opacity-90' : ''}`}
        >
            {isAdding ? 'Added' : 'Add to bag'}
        </button>
    );
};

export default AddToCartButton;
