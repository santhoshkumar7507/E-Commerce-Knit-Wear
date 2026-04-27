import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { products as allProducts } from './temp_products.js';

// Product Model
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: Array, required: true },
    category: { type: String, required: true },
    subCategory: { type: String, required: true },
    sizes: { type: Array, required: true },
    bestseller: { type: Boolean },
    date: { type: Number, required: true }
})

const productModel = mongoose.models.product || mongoose.model("product", productSchema);

// Cloudinary Config
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY
});

const seedDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
        console.log("Connected to DB");

        // Clear existing products
        await productModel.deleteMany({});
        console.log("Cleared existing products");

        const assetsPath = path.join(process.cwd(), '..', 'frontend', 'src', 'assets');

        let count = 0;
        for (const item of allProducts) {
            count++;
            console.log(`[${count}/${allProducts.length}] Uploading images for ${item.name}...`);
            
            const uniqueImages = [...new Set(item.image)];
            const uploadedMap = {};

            for (const imgName of uniqueImages) {
                const imgPath = path.join(assetsPath, imgName);
                if (fs.existsSync(imgPath)) {
                    try {
                        const result = await cloudinary.uploader.upload(imgPath, { resource_type: 'image' });
                        uploadedMap[imgName] = result.secure_url;
                    } catch (uploadError) {
                        console.error(`Failed to upload ${imgName}:`, uploadError.message);
                    }
                } else {
                    console.warn(`File not found: ${imgPath}`);
                }
            }

            const imageUrls = item.image.map(imgName => uploadedMap[imgName]).filter(url => url !== undefined);

            if (imageUrls.length > 0) {
                const productData = {
                    name: item.name,
                    description: item.description,
                    price: Number(item.price),
                    category: item.category,
                    subCategory: item.subCategory,
                    sizes: item.sizes,
                    bestseller: item.bestseller,
                    image: imageUrls,
                    date: item.date || Date.now()
                };
                
                const product = new productModel(productData);
                await product.save();
                console.log(`Product added: ${item.name}`);
            } else {
                console.error(`Skipping ${item.name} because no images were uploaded.`);
            }
        }

        console.log("Seeding completed successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding DB:", error);
        process.exit(1);
    }
};

seedDB();
