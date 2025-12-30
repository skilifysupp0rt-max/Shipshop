const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'images', 'products');

// List of all expected files from our previous script's knowledge
// We can just rely on the fact that if it's missing, we need to fill it.
// Let's get a list of what DOES exist.

if (!fs.existsSync(dir)) {
    console.error("Directory not found!");
    process.exit(1);
}

const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg'));

if (files.length === 0) {
    console.error("No images found to copy from!");
    process.exit(1);
}

const categories = {
    men: [
        'men-tee-black.jpg', 'men-hoodie-grey.jpg', 'men-leather-jacket.jpg',
        'men-chino-pants.jpg', 'men-sneakers-white.jpg', 'men-streetwear.jpg',
        'men-suit-blue.jpg', 'men-shirt-white.jpg', 'men-boots.jpg',
        'men-glasses.jpg', 'men-polo.jpg', 'men-shorts.jpg',
        'men-casual.jpg', 'men-coat.jpg', 'men-denim.jpg',
        'men-jacket-bomber.jpg', 'men-sweater.jpg', 'men-tshirt-red.jpg',
        'men-summer.jpg', 'men-classic.jpg'
    ],
    women: [
        'women-dress-red.jpg', 'women-white-top.jpg', 'women-jeans.jpg',
        'women-floral-dress.jpg', 'women-blouse.jpg', 'women-heels.jpg',
        'women-purse.jpg', 'women-skirt.jpg', 'women-summer-hat.jpg',
        'women-jacket.jpg', 'women-cardigan.jpg', 'women-coat-beige.jpg',
        'women-dress-black.jpg', 'women-sandals.jpg', 'women-coat-check.jpg',
        'women-hat.jpg', 'women-activewear.jpg', 'women-scarf.jpg',
        'women-boots-leather.jpg', 'women-sweater.jpg'
    ],
    kids: [
        'kids-toys-car.jpg', 'kids-bear.jpg', 'kids-lego.jpg',
        'kids-dress.jpg', 'kids-shirt.jpg', 'kids-shoes.jpg',
        'kids-baby.jpg', 'kids-room.jpg', 'kids-blocks.jpg',
        'kids-painting.jpg', 'kids-denim.jpg', 'kids-hoodie.jpg',
        'kids-backpack.jpg', 'kids-bicycle.jpg', 'kids-hero.jpg'
    ],
    accessories: [
        'acc-watch-gold.jpg', 'acc-bag-leather.jpg', 'acc-sneaker-red.jpg',
        'acc-watch-black.jpg', 'acc-bag-travel.jpg', 'acc-tie.jpg',
        'acc-wallet.jpg', 'acc-jewelry-gold.jpg', 'acc-sunglasses.jpg',
        'acc-headphones.jpg', 'acc-perfume.jpg', 'acc-belt.jpg',
        'acc-ring.jpg', 'acc-necklace.jpg', 'acc-bracelet.jpg'
    ]
};

// Helper: Get a random existing file from the directory
const getRandomFile = () => files[Math.floor(Math.random() * files.length)];

// Helper: Get a specific fallback if available, else random
const getFallback = (category) => {
    // Try to find ANY file in the directory that starts with the category name
    const catFiles = files.filter(f => f.startsWith(category));
    if (catFiles.length > 0) return catFiles[Math.floor(Math.random() * catFiles.length)];
    return getRandomFile();
}

console.log(`Found ${files.length} existing images.`);

let filled = 0;

Object.entries(categories).forEach(([cat, imgList]) => {
    imgList.forEach(imgName => {
        const targetPath = path.join(dir, imgName);
        if (!fs.existsSync(targetPath)) {
            // It's missing! Copy a fallback.
            const sourceName = getFallback(cat);
            const sourcePath = path.join(dir, sourceName);

            try {
                fs.copyFileSync(sourcePath, targetPath);
                console.log(`Filled missing ${imgName} with copy of ${sourceName}`);
                filled++;
            } catch (err) {
                console.error(`Failed to copy to ${imgName}: ${err}`);
            }
        }
    });
});

console.log(`Filled ${filled} missing images.`);
