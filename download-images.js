const fs = require('fs');
const https = require('https');
const path = require('path');

// Helper to generate Unsplash URLs
const getUrl = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=1000&auto=format&fit=crop`;

const categories = {
    men: [
        { id: '1521572163474-6864f9cf17ab', name: 'men-tee-black.jpg' },
        { id: '1556821840-3a63f95609a7', name: 'men-hoodie-grey.jpg' },
        { id: '1551028919-ac66c9a3d683', name: 'men-leather-jacket.jpg' },
        { id: '1624378439575-d8705ad7ae80', name: 'men-chino-pants.jpg' },
        { id: '1593030761757-71bd90dbe364', name: 'men-sneakers-white.jpg' },
        { id: '1617137968427-85924c800a22', name: 'men-streetwear.jpg' },
        { id: '1594938623034-a8019663dd6e', name: 'men-suit-blue.jpg' },
        { id: '1602810318383-e386cc2a3ccf', name: 'men-shirt-white.jpg' },
        { id: '1504194953254-1a2f5859ddf5', name: 'men-boots.jpg' },
        { id: '1487222477894-8943e31ef7b2', name: 'men-glasses.jpg' },
        { id: '1533681561027-d1502dc86cd3', name: 'men-polo.jpg' },
        { id: '1564859228447-32cc52d24279', name: 'men-shorts.jpg' },
        { id: '1523381210434-271e8be1f52b', name: 'men-casual.jpg' },
        { id: '1480455624313-e29b44bbfde1', name: 'men-coat.jpg' },
        { id: '1559583109-3e7928134b22', name: 'men-denim.jpg' },
        { id: '1534030347209-7147b4e2f448', name: 'men-jacket-bomber.jpg' },
        { id: '1479064562136-13009b021c4b', name: 'men-sweater.jpg' },
        { id: '1503341455253-b2e723099de5', name: 'men-tshirt-red.jpg' },
        { id: '1472417583565-62e7b3a49171', name: 'men-summer.jpg' },
        { id: '1507680436348-1dc929007fdd', name: 'men-classic.jpg' },
    ],
    women: [
        { id: '1595777457583-95e059d581b8', name: 'women-dress-red.jpg' },
        { id: '1434389677669-e08b4cac3105', name: 'women-white-top.jpg' },
        { id: '1541099649105-f69ad21f3246', name: 'women-jeans.jpg' },
        { id: '1515347619252-60a6bf4fffce', name: 'women-floral-dress.jpg' },
        { id: '1525507119028-ed4c629a60ca', name: 'women-blouse.jpg' },
        { id: '1551163943-3f6a29e7dc29', name: 'women-heels.jpg' },
        { id: '1548036328-c9fa89d128fa', name: 'women-purse.jpg' },
        { id: '1539008835657-9e8e9680c956', name: 'women-skirt.jpg' },
        { id: '1529139574466-a30222ade8ce', name: 'women-summer-hat.jpg' },
        { id: '1485968579580-b6d095142e6e', name: 'women-jacket.jpg' },
        { id: '1581044777550-4b90d56b0258', name: 'women-cardigan.jpg' },
        { id: '1609505848946-7bbc37fafb92', name: 'women-coat-beige.jpg' },
        { id: '1566174053879-31528523f8ae', name: 'women-dress-black.jpg' },
        { id: '1554568129-5af63a0caa0e', name: 'women-sandals.jpg' },
        { id: '1552874863-12eec744da40', name: 'women-coat-check.jpg' },
        { id: '1509631179647-b82939b75298', name: 'women-hat.jpg' },
        { id: '1516762689617-e1cffcef479d', name: 'women-activewear.jpg' },
        { id: '1506152983157-60a6bc4a54c9', name: 'women-scarf.jpg' },
        { id: '1550614000-4b9519e02324', name: 'women-boots-leather.jpg' },
        { id: '1517841905240-472988babdf9', name: 'women-sweater.jpg' },
    ],
    kids: [
        { id: '1519238263530-99bdd11df2ea', name: 'kids-toys-car.jpg' },
        { id: '1596464716127-6d7de5a4a586', name: 'kids-bear.jpg' },
        { id: '1515488042361-25f0882f4e3c', name: 'kids-lego.jpg' },
        { id: '1566576912902-1b6b790292fe', name: 'kids-dress.jpg' },
        { id: '1514090458221-65bb69cf63e6', name: 'kids-shirt.jpg' },
        { id: '1621452773781-0f992fd1f5cb', name: 'kids-shoes.jpg' },
        { id: '1503919545874-86493779a987', name: 'kids-baby.jpg' },
        { id: '1471286174890-9c112ffca5b4', name: 'kids-room.jpg' },
        { id: '1532330384815-1907d49726ac', name: 'kids-blocks.jpg' },
        { id: '1519457431-44ccd64a579b', name: 'kids-painting.jpg' },
        { id: '1598460662288-0f3747b0e14c', name: 'kids-denim.jpg' },
        { id: '1604467794349-0b74285de7e7', name: 'kids-hoodie.jpg' },
        { id: '1530635441221-d1c8280f588c', name: 'kids-backpack.jpg' },
        { id: '1551351111-48866579fc9c', name: 'kids-bicycle.jpg' },
        { id: '1545558014-8692077e9b5c', name: 'kids-hero.jpg' },
    ],
    accessories: [
        { id: '1524592094714-0f0654e20314', name: 'acc-watch-gold.jpg' },
        { id: '1584917865442-de89df76afd3', name: 'acc-bag-leather.jpg' },
        { id: '1542291026-7eec264c27ff', name: 'acc-sneaker-red.jpg' },
        { id: '1523293188-7554d16ba8ae', name: 'acc-watch-black.jpg' },
        { id: '1591561954557-26941169b49e', name: 'acc-bag-travel.jpg' },
        { id: '1505740420923-441d1743a509', name: 'acc-tie.jpg' },
        { id: '1576053139778-7e32f2a07913', name: 'acc-wallet.jpg' },
        { id: '1611591437281-460bfbe1220a', name: 'acc-jewelry-gold.jpg' },
        { id: '1535632728925-385e18e22f8d', name: 'acc-sunglasses.jpg' },
        { id: '1606760227091-3dd870d97f1d', name: 'acc-headphones.jpg' },
        { id: '1509941943102-10c232535736', name: 'acc-perfume.jpg' },
        { id: '1590736969955-71cc94801759', name: 'acc-belt.jpg' },
        { id: '1620799140408-ed5341cd2431', name: 'acc-ring.jpg' },
        { id: '1618377383921-2e646279f82d', name: 'acc-necklace.jpg' },
        { id: '1559056961-7973c38096a6', name: 'acc-bracelet.jpg' },
    ]
};

const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        if (fs.existsSync(filepath)) {
            // Check if file is valid/non-empty
            const stats = fs.statSync(filepath);
            if (stats.size > 0) {
                console.log(`Skipping existing: ${path.basename(filepath)}`);
                resolve(filepath);
                return;
            } else {
                fs.unlinkSync(filepath); // Remove empty file
            }
        }

        const file = fs.createWriteStream(filepath);
        const request = https.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        }, (response) => {
            if (response.statusCode === 200) {
                response.pipe(file);
                file.on('finish', () => {
                    file.close(() => resolve(filepath));
                });
            } else if (response.statusCode === 302 || response.statusCode === 301) {
                if (response.headers.location) {
                    downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
                    return;
                }
                reject(`Redirect without location: ${response.statusCode}`);
            } else {
                fs.unlink(filepath, () => { });
                reject(`Server responded with ${response.statusCode}`);
            }
        });

        request.on('error', (err) => {
            fs.unlink(filepath, () => { });
            reject(err.message);
        });

        file.on('error', (err) => {
            fs.unlink(filepath, () => { });
            reject(err.message);
        });
    });
};

const wait = (ms) => new Promise(res => setTimeout(res, ms));

async function downloadAll() {
    const dir = path.join(__dirname, 'public', 'images', 'products');
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    console.log('Starting bulk download check with headers...');

    const allImages = [
        ...categories.men,
        ...categories.women,
        ...categories.kids,
        ...categories.accessories
    ];

    let success = 0;
    let failed = 0;

    for (const img of allImages) {
        const filepath = path.join(dir, img.name);
        try {
            await downloadImage(getUrl(img.id), filepath);
            process.stdout.write(`.`);
            success++;
            await wait(200); // 200ms delay to be polite
        } catch (e) {
            console.error(`\nFailed to download ${img.name}: ${e}`);
            failed++;
        }
    }
    console.log(`\nOperation complete. Success: ${success}, Failed: ${failed}`);
}

downloadAll();
