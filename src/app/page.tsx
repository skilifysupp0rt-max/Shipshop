"use client";

import HeroSlider from '@/components/home/HeroSlider';
import CategoryCircles from '@/components/home/CategoryCircles';
import ProductRow from '@/components/home/ProductRow';
import FeaturesBanner from '@/components/home/FeaturesBanner';
import Newsletter from '@/components/home/Newsletter';
import BrandSlider from '@/components/home/BrandSlider';
import Testimonials from '@/components/home/Testimonials';
import BlogSnippets from '@/components/home/BlogSnippets';
import { mockProducts } from '@/data/mockData';

export default function Home() {
  const menProducts = mockProducts.filter(p => p.category === 'men');
  const womenProducts = mockProducts.filter(p => p.category === 'women');
  const kidsProducts = mockProducts.filter(p => p.category === 'kids');
  const accProducts = mockProducts.filter(p => p.category === 'accessories');
  const newArrivals = mockProducts.slice(0, 8);

  // Promo Cards Config - EXPANDED TO 5 CARDS PER SECTION
  const menPromos = [
    { title: "Street Style", subtitle: "Urban Collection", image: "/images/products/men-hoodie-grey.jpg", color: "from-gray-900" },
    { title: "Formal Look", subtitle: "Business Class", image: "/images/products/men-suit-blue.jpg", color: "from-blue-900" },
    { title: "Summer Vibes", subtitle: "Casual Wear", image: "/images/products/men-shorts.jpg", color: "from-orange-800" },
    { title: "Gym Ready", subtitle: "Activewear", image: "/images/products/men-tee-black.jpg", color: "from-red-900" },
    { title: "Denim Days", subtitle: "Jeans Special", image: "/images/products/men-chino-pants.jpg", color: "from-blue-800" },
  ];

  const womenPromos = [
    { title: "Evening Wear", subtitle: "Elegant", image: "/images/products/women-dress-red.jpg", color: "from-red-900" },
    { title: "Office Chic", subtitle: "Professional", image: "/images/products/women-blouse.jpg", color: "from-purple-900" },
    { title: "Accessories", subtitle: "Complete Look", image: "/images/products/women-purse.jpg", color: "from-pink-900" },
    { title: "Summer Dress", subtitle: "Floral Prints", image: "/images/products/women-floral-dress.jpg", color: "from-green-800" },
    { title: "Footwear", subtitle: "Heels & more", image: "/images/products/women-heels.jpg", color: "from-yellow-900" },
  ];

  const techPromos = [
    { title: "Smart Watches", subtitle: "Connected", image: "/images/products/acc-watch-gold.jpg", color: "from-yellow-900" },
    { title: "Audio Pro", subtitle: "Sound System", image: "/images/products/acc-headphones.jpg", color: "from-indigo-900" },
    { title: "Travel Gear", subtitle: "Adventure", image: "/images/products/acc-bag-travel.jpg", color: "from-green-900" },
    { title: "Sneakerhead", subtitle: "Limited Edition", image: "/images/products/acc-sneaker-red.jpg", color: "from-red-900" },
    { title: "Leather Goods", subtitle: "Premium Wallets", image: "/images/products/acc-bag-leather.jpg", color: "from-stone-900" },
  ];

  return (
    <div className="bg-white pb-20">

      {/* 1. Category Circles (Sticky) */}
      <CategoryCircles />

      {/* 2. B2B Hero Slider (Merchant Focused) */}
      <div className="h-[500px] md:h-[650px] relative z-0">
        <HeroSlider />
      </div>

      <div className="bg-gray-50/50">
        {/* 3. Flash Sale / Hot Deals Row */}
        <ProductRow
          title="Flash Sale"
          linkHref="/collections/all"
          linkText="Ends in 02:14:55"
          products={newArrivals}
          banner="Super Deals Up to 70% Off"
        />

        {/* 4. New Products + 5 Promos */}
        <ProductRow
          title="New Products"
          linkHref="/collections/men"
          products={menProducts.slice(0, 5)}
          promos={menPromos}
        />

        {/* 5. Hot Selling + 5 Promos */}
        <ProductRow
          title="Hot Selling"
          linkHref="/collections/women"
          products={womenProducts}
          promos={womenPromos}
        />

        {/* 6. Kids Zone */}
        <ProductRow
          title="Kids & Toys"
          linkHref="/collections/kids"
          products={kidsProducts}
        />

        {/* 7. Recommended + 5 Promos */}
        <ProductRow
          title="Recommended"
          linkHref="/collections/accessories"
          products={accProducts}
          promos={techPromos}
        />
      </div>

      {/* Trust Signals */}
      <FeaturesBanner />

      {/* Brand Slider */}
      <BrandSlider />

      {/* Testimonials */}
      <Testimonials />

      {/* Blog/News */}
      <BlogSnippets />

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
}
