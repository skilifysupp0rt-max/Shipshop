export interface SubCategory {
    id: string;
    title: string;
    href: string;
}

export interface CategoryColumn {
    title: string;
    items: SubCategory[];
}

export interface MegaMenuCategory {
    id: string;
    title: string;
    href: string;
    columns: CategoryColumn[];
    featuredImage: {
        src: string;
        title: string;
        href: string;
    };
}

export const mockCategories: MegaMenuCategory[] = [
    {
        id: 'men',
        title: 'Men',
        href: '/collections/men',
        columns: [
            {
                title: 'Clothing',
                items: [
                    { id: 'm-tshirts', title: 'T-Shirts & Polos', href: '/collections/men/t-shirts' },
                    { id: 'm-hoodies', title: 'Hoodies & Sweatshirts', href: '/collections/men/hoodies' },
                    { id: 'm-jackets', title: 'Jackets & Coats', href: '/collections/men/jackets' },
                    { id: 'm-pants', title: 'Pants & Chinos', href: '/collections/men/pants' },
                    { id: 'm-jeans', title: 'Jeans', href: '/collections/men/jeans' },
                ],
            },
            {
                title: 'Shoes',
                items: [
                    { id: 'm-sneakers', title: 'Sneakers', href: '/collections/men/sneakers' },
                    { id: 'm-boots', title: 'Boots', href: '/collections/men/boots' },
                    { id: 'm-formal', title: 'Formal Shoes', href: '/collections/men/formal' },
                    { id: 'm-sandals', title: 'Slides & Sandals', href: '/collections/men/sandals' },
                ],
            },
            {
                title: 'Accessories',
                items: [
                    { id: 'm-watches', title: 'Watches', href: '/collections/men/watches' },
                    { id: 'm-bags', title: 'Bags & Backpacks', href: '/collections/men/bags' },
                    { id: 'm-hats', title: 'Hats & Caps', href: '/collections/men/hats' },
                    { id: 'm-belts', title: 'Belts', href: '/collections/men/belts' },
                ],
            },
        ],
        featuredImage: {
            src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1974&auto=format&fit=crop',
            title: 'New Season Streetwear',
            href: '/collections/men/new-arrivals',
        },
    },
    {
        id: 'women',
        title: 'Women',
        href: '/collections/women',
        columns: [
            {
                title: 'Clothing',
                items: [
                    { id: 'w-dresses', title: 'Dresses', href: '/collections/women/dresses' },
                    { id: 'w-tops', title: 'Tops & T-Shirts', href: '/collections/women/tops' },
                    { id: 'w-jackets', title: 'Jackets & Coats', href: '/collections/women/jackets' },
                    { id: 'w-knitwear', title: 'Knitwear', href: '/collections/women/knitwear' },
                    { id: 'w-jeans', title: 'Jeans', href: '/collections/women/jeans' },
                ],
            },
            {
                title: 'Shoes',
                items: [
                    { id: 'w-sneakers', title: 'Sneakers', href: '/collections/women/sneakers' },
                    { id: 'w-boots', title: 'Boots', href: '/collections/women/boots' },
                    { id: 'w-heels', title: 'Heels', href: '/collections/women/heels' },
                    { id: 'w-sandals', title: 'Sandals', href: '/collections/women/sandals' },
                ],
            },
            {
                title: 'Accessories',
                items: [
                    { id: 'w-bags', title: 'Handbags', href: '/collections/women/bags' },
                    { id: 'w-jewelry', title: 'Jewelry', href: '/collections/women/jewelry' },
                    { id: 'w-sunglasses', title: 'Sunglasses', href: '/collections/women/sunglasses' },
                    { id: 'w-scarves', title: 'Scarves', href: '/collections/women/scarves' },
                ],
            },
        ],
        featuredImage: {
            src: 'https://images.unsplash.com/photo-1534126511673-b6899657816a?q=80&w=1974&auto=format&fit=crop',
            title: 'Summer Collection',
            href: '/collections/women/summer',
        },
    },
];
