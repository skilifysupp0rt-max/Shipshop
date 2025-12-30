import { Product } from '@/types';

// Helper to create variants
const createVariants = (sizes: string[], price: number) => {
    return sizes.map((size, idx) => ({
        id: `var_${Math.random().toString(36).substr(2, 9)}`,
        title: size,
        prices: [{ amount: price, currency_code: 'usd' }]
    }));
};

export const mockProducts: Product[] = [
    // --- MEN ---
    {
        id: 'm_01',
        title: 'Essential Black Tee',
        handle: 'men-tee-black',
        thumbnail: '/images/products/men-tee-black.jpg',
        description: 'A staple for every wardrobe. Made from premium cotton.',
        images: ['/images/products/men-tee-black.jpg', '/images/products/men-streetwear.jpg'],
        colors: ['Black', 'White', 'Grey'],
        variants: createVariants(['S', 'M', 'L', 'XL'], 2500)
    },
    {
        id: 'm_02',
        title: 'Urban Grey Hoodie',
        handle: 'men-hoodie-grey',
        thumbnail: '/images/products/men-hoodie-grey.jpg',
        description: 'Heavyweight fleece hoodie for maximum comfort.',
        images: ['/images/products/men-hoodie-grey.jpg', '/images/products/men-streetwear.jpg'],
        colors: ['Grey', 'Black', 'Navy'],
        variants: createVariants(['S', 'M', 'L', 'XL'], 6500)
    },
    {
        id: 'm_03',
        title: 'Classic Leather Jacket',
        handle: 'men-leather-jacket',
        thumbnail: '/images/products/men-leather-jacket.jpg',
        description: 'Genuine leather biker jacket.',
        images: ['/images/products/men-leather-jacket.jpg'],
        colors: ['Black'],
        variants: createVariants(['M', 'L', 'XL'], 25000)
    },
    {
        id: 'm_04',
        title: 'Slim Fit Chinos',
        handle: 'men-chino-pants',
        thumbnail: '/images/products/men-chino-pants.jpg',
        description: 'Versatile chinos perfect for work or casual wear.',
        images: ['/images/products/men-chino-pants.jpg'],
        colors: ['Khaki', 'Navy', 'Olive'],
        variants: createVariants(['30', '32', '34', '36'], 5500)
    },
    {
        id: 'm_05',
        title: 'Minimalist Sneakers',
        handle: 'men-sneakers-white',
        thumbnail: '/images/products/men-sneakers-white.jpg',
        description: 'Clean design white sneakers.',
        images: ['/images/products/men-sneakers-white.jpg'],
        colors: ['White', 'Black'],
        variants: createVariants(['8', '9', '10', '11'], 8900)
    },
    {
        id: 'm_06',
        title: 'Streetwear Graphic Tee',
        handle: 'men-streetwear',
        thumbnail: '/images/products/men-streetwear.jpg',
        description: 'Bold graphic print tee.',
        images: ['/images/products/men-streetwear.jpg'],
        colors: ['Black'],
        variants: createVariants(['S', 'M', 'L'], 3500)
    },
    {
        id: 'm_07',
        title: 'Navy Modern Suit',
        handle: 'men-suit-blue',
        thumbnail: '/images/products/men-suit-blue.jpg',
        description: 'Sharp tailoring for the modern man.',
        images: ['/images/products/men-suit-blue.jpg'],
        colors: ['Navy', 'Charcoal'],
        variants: createVariants(['48', '50', '52'], 35000)
    },
    {
        id: 'm_08',
        title: 'Crisp White Shirt',
        handle: 'men-shirt-white',
        thumbnail: '/images/products/men-shirt-white.jpg',
        description: 'Essential oxford shirt.',
        images: ['/images/products/men-shirt-white.jpg'],
        colors: ['White', 'Blue'],
        variants: createVariants(['S', 'M', 'L', 'XL'], 4500)
    },
    {
        id: 'm_09',
        title: 'Rugged Leather Boots',
        handle: 'men-boots',
        thumbnail: '/images/products/men-boots.jpg',
        description: 'Durable boots ready for any terrain.',
        images: ['/images/products/men-boots.jpg'],
        colors: ['Brown', 'Black'],
        variants: createVariants(['9', '10', '11'], 12000)
    },
    {
        id: 'm_10',
        title: 'Designer Glasses',
        handle: 'men-glasses',
        thumbnail: '/images/products/men-glasses.jpg',
        description: 'Sophisticated eyewear.',
        images: ['/images/products/men-glasses.jpg'],
        colors: ['Black', 'Tortoise'],
        variants: createVariants(['One Size'], 15000)
    },
    {
        id: 'm_11',
        title: 'Performance Polo',
        handle: 'men-polo',
        thumbnail: '/images/products/men-polo.jpg',
        description: 'Breathable fabric for active days.',
        images: ['/images/products/men-polo.jpg'],
        colors: ['Navy', 'White', 'Red'],
        variants: createVariants(['S', 'M', 'L'], 4500)
    },
    {
        id: 'm_12',
        title: 'Summer Shorts',
        handle: 'men-shorts',
        thumbnail: '/images/products/men-shorts.jpg',
        description: 'Lightweight shorts for the heat.',
        images: ['/images/products/men-shorts.jpg'],
        colors: ['Beige', 'Blue'],
        variants: createVariants(['30', '32', '34'], 3500)
    },

    // --- WOMEN ---
    {
        id: 'w_01',
        title: 'Red Evening Dress',
        handle: 'women-dress-red',
        thumbnail: '/images/products/women-dress-red.jpg',
        description: 'Stunning red dress for special occasions.',
        images: ['/images/products/women-dress-red.jpg'],
        colors: ['Red', 'Black'],
        variants: createVariants(['XS', 'S', 'M', 'L'], 18000)
    },
    {
        id: 'w_02',
        title: 'White Summer Top',
        handle: 'women-white-top',
        thumbnail: '/images/products/women-white-top.jpg',
        description: 'Breezy cotton top.',
        images: ['/images/products/women-white-top.jpg'],
        colors: ['White', 'Cream'],
        variants: createVariants(['S', 'M', 'L'], 3500)
    },
    {
        id: 'w_03',
        title: 'High-Waist Jeans',
        handle: 'women-jeans',
        thumbnail: '/images/products/women-jeans.jpg',
        description: 'Vintage fit denim.',
        images: ['/images/products/women-jeans.jpg'],
        colors: ['Blue', 'Black'],
        variants: createVariants(['26', '27', '28', '29'], 6500)
    },
    {
        id: 'w_04',
        title: 'Floral Midi Dress',
        handle: 'women-floral-dress',
        thumbnail: '/images/products/women-floral-dress.jpg',
        description: 'Beautiful floral print dress.',
        images: ['/images/products/women-floral-dress.jpg'],
        colors: ['Multi'],
        variants: createVariants(['S', 'M', 'L'], 7500)
    },
    {
        id: 'w_05',
        title: 'Silk Blouse',
        handle: 'women-blouse',
        thumbnail: '/images/products/women-blouse.jpg',
        description: 'Luxurious silk blouse.',
        images: ['/images/products/women-blouse.jpg'],
        colors: ['Pink', 'White'],
        variants: createVariants(['S', 'M', 'L'], 9500)
    },
    {
        id: 'w_06',
        title: 'Classic Pumps',
        handle: 'women-heels',
        thumbnail: '/images/products/women-heels.jpg',
        description: 'Timeless heels for work or play.',
        images: ['/images/products/women-heels.jpg'],
        colors: ['Black', 'Nude'],
        variants: createVariants(['37', '38', '39', '40'], 11000)
    },
    {
        id: 'w_07',
        title: 'Leather Purse',
        handle: 'women-purse',
        thumbnail: '/images/products/women-purse.jpg',
        description: 'Italian leather handbag.',
        images: ['/images/products/women-purse.jpg'],
        colors: ['Brown', 'Black'],
        variants: createVariants(['One Size'], 22000)
    },
    {
        id: 'w_08',
        title: 'Pleated Skirt',
        handle: 'women-skirt',
        thumbnail: '/images/products/women-skirt.jpg',
        description: 'Elegant pleated midi skirt.',
        images: ['/images/products/women-skirt.jpg'],
        colors: ['Green', 'Black'],
        variants: createVariants(['S', 'M', 'L'], 5500)
    },
    {
        id: 'w_09',
        title: 'Summer Hat',
        handle: 'women-summer-hat',
        thumbnail: '/images/products/women-summer-hat.jpg',
        description: 'Wide brim straw hat.',
        images: ['/images/products/women-summer-hat.jpg'],
        colors: ['Straw'],
        variants: createVariants(['One Size'], 2500)
    },
    {
        id: 'w_10',
        title: 'Denim Jacket',
        handle: 'women-jacket',
        thumbnail: '/images/products/women-jacket.jpg',
        description: 'Classic denim jacket.',
        images: ['/images/products/women-jacket.jpg'],
        colors: ['Blue'],
        variants: createVariants(['S', 'M', 'L'], 6000)
    },

    // --- KIDS ---
    {
        id: 'k_01',
        title: 'Toy Race Car',
        handle: 'kids-toys-car',
        thumbnail: '/images/products/kids-toys-car.jpg',
        description: 'Fast and fun toy car.',
        images: ['/images/products/kids-toys-car.jpg'],
        colors: ['Red'],
        variants: createVariants(['One Size'], 1500)
    },
    {
        id: 'k_02',
        title: 'Teddy Bear',
        handle: 'kids-bear',
        thumbnail: '/images/products/kids-bear.jpg',
        description: 'Soft and cuddly teddy bear.',
        images: ['/images/products/kids-bear.jpg'],
        colors: ['Brown'],
        variants: createVariants(['One Size'], 2500)
    },
    {
        id: 'k_03',
        title: 'Building Blocks',
        handle: 'kids-lego',
        thumbnail: '/images/products/kids-lego.jpg',
        description: 'Creative building set.',
        images: ['/images/products/kids-lego.jpg'],
        colors: ['Multi'],
        variants: createVariants(['Standard'], 4500)
    },
    {
        id: 'k_04',
        title: 'Party Dress',
        handle: 'kids-dress',
        thumbnail: '/images/products/kids-dress.jpg',
        description: 'Sparkly dress for parties.',
        images: ['/images/products/kids-dress.jpg'],
        colors: ['Pink', 'Silver'],
        variants: createVariants(['4Y', '6Y', '8Y'], 5500)
    },
    {
        id: 'k_05',
        title: 'Cool Graphic Shirt',
        handle: 'kids-shirt',
        thumbnail: '/images/products/kids-shirt.jpg',
        description: 'Fun graphic tee.',
        images: ['/images/products/kids-shirt.jpg'],
        colors: ['White', 'Blue'],
        variants: createVariants(['4Y', '6Y', '8Y'], 2000)
    },
    {
        id: 'k_06',
        title: 'Kids Sneakers',
        handle: 'kids-shoes',
        thumbnail: '/images/products/kids-shoes.jpg',
        description: 'Durable sneakers for playing.',
        images: ['/images/products/kids-shoes.jpg'],
        colors: ['Blue', 'Red'],
        variants: createVariants(['30', '32', '34'], 4000)
    },

    // --- ACCESSORIES ---
    {
        id: 'a_01',
        title: 'Gold Watch',
        handle: 'acc-watch-gold',
        thumbnail: '/images/products/acc-watch-gold.jpg',
        description: 'Premium gold watch.',
        images: ['/images/products/acc-watch-gold.jpg'],
        colors: ['Gold'],
        variants: createVariants(['Standard'], 25000)
    },
    {
        id: 'a_02',
        title: 'Leather Weekender',
        handle: 'acc-bag-leather',
        thumbnail: '/images/products/acc-bag-leather.jpg',
        description: 'Perfect for short trips.',
        images: ['/images/products/acc-bag-leather.jpg'],
        colors: ['Brown'],
        variants: createVariants(['Standard'], 35000)
    },
    {
        id: 'a_03',
        title: 'Red Sneakers',
        handle: 'acc-sneaker-red',
        thumbnail: '/images/products/acc-sneaker-red.jpg',
        description: 'Statement sneakers.',
        images: ['/images/products/acc-sneaker-red.jpg'],
        colors: ['Red'],
        variants: createVariants(['9', '10', '11'], 12000)
    },
    {
        id: 'a_04',
        title: 'Travel Bag',
        handle: 'acc-bag-travel',
        thumbnail: '/images/products/acc-bag-travel.jpg',
        description: 'Spacious canvas travel bag.',
        images: ['/images/products/acc-bag-travel.jpg'],
        colors: ['Green'],
        variants: createVariants(['Standard'], 15000)
    },
    {
        id: 'a_05',
        title: 'Silk Tie',
        handle: 'acc-tie',
        thumbnail: '/images/products/acc-tie.jpg',
        description: 'Formal silk tie.',
        images: ['/images/products/acc-tie.jpg'],
        colors: ['Blue', 'Red'],
        variants: createVariants(['Standard'], 4500)
    }
];
