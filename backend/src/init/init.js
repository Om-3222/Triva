import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Because we're using ES modules ("type": "module" in package.json), __dirname needs to be constructed
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_URL = 'http://localhost:5000/api/products/';
const PUBLIC_DIR = path.resolve(__dirname, '../public');

async function initProducts() {
    try {
        console.log(`Reading categories from: ${PUBLIC_DIR}`);
        const categories = await fs.readdir(PUBLIC_DIR);

        for (const category of categories) {
            const categoryPath = path.join(PUBLIC_DIR, category);
            const stat = await fs.stat(categoryPath);

            if (stat.isDirectory()) {
                const files = await fs.readdir(categoryPath);
                console.log(`\nFound category: ${category} (${files.length} items)`);

                for (const file of files) {
                    const filePath = path.join(categoryPath, file);
                    const fileStat = await fs.stat(filePath);

                    if (fileStat.isFile() && file.match(/\.(jpg|jpeg|png)$/i)) {
                        // Create a formatted human-readable name from the filename
                        const name = file
                            .replace(/\.[^/.]+$/, "") // Remove file extension
                            .split(/[-_]+/) // Split by hyphens or underscores
                            .map(w => w.charAt(0).toUpperCase() + w.slice(1)) // Capitalize words
                            .join(' ');

                        const price = Math.floor(Math.random() * 50000); // Random price
                        const originalPrice = 50000 + Math.floor(Math.random() * 50000); // Random price
                        const stock = Math.floor(Math.random() * 100) + 10;   // Random stock between 10 and 109
                        const description = `This is a high-quality ${name} currently curated under our ${category} section. It comes with premium build quality and reliable performance!`;

                        console.log(`➔ Uploading product: ${name} ...`);

                        const formData = new FormData();
                        formData.append('name', name);
                        formData.append('price', price.toString());
                        formData.append('originalPrice', originalPrice.toString());
                        formData.append('description', description);
                        formData.append('stock', stock.toString());
                        formData.append('category', category);

                        // Parse file into a Blob to append to the native Node.js FormData instance
                        const buffer = await fs.readFile(filePath);
                        const mimeType = file.endsWith('.png') ? 'image/png' : 'image/jpeg';
                        const fileBlob = new Blob([buffer], { type: mimeType });
                        formData.append('image', fileBlob, file);
                        formData.append('createdBy', '69beb63b44642fde95cc21a8');

                        try {
                            const response = await fetch(API_URL, {
                                method: 'POST',
                                body: formData
                            });

                            if (!response.ok) {
                                const errorText = await response.text();
                                console.error(`   ❌ Failed to create ${name}: ${response.status} ${response.statusText}`, errorText);
                            } else {
                                console.log(`   ✅ Successfully created ${name}!`);
                            }
                        } catch (apiErr) {
                            console.error(`   🚨 Connection error for ${name}: `, apiErr.message);
                        }
                    }
                }
            }
        }

        console.log("\n🎉 All products have been processed and initialized!");
    } catch (err) {
        console.error("Initialization suddenly failed:", err);
    }
}

initProducts();
