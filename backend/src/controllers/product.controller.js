
import Product from '../models/product.model.js';
import cloudinary from '../config/cloudinary.js';

// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
    try {
        const { search, category, minPrice, maxPrice, sort } = req.query;

        let filter = {};

        if (search) {
            const keywords = search
                .toLowerCase()
                .split(" ")
                .filter(word => word.length > 2);

            filter.name = {
                $regex: keywords.join("|"),
                $options: "i"
            };
        }

        if (category) {
            filter.category = category;
        }

        if (minPrice || maxPrice) {
            filter.price = {};

            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        let sortOption = {};
        if (sort === "lowToHigh") sortOption.price = 1;
        if (sort === "highToLow") sortOption.price = -1;

        const products = await Product.find(filter).sort(sortOption);

        res.json(products);
    } catch (err) {
        console.error("getProducts Error:", err.message, err.stack);
        res.status(500).json({ msg: "Server error" });
    }
};

// GET SINGLE PRODUCT
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ msg: "Product not found" });
        }

        res.json(product);
    } catch (err) {
        res.status(500).json({ msg: "Server error" });
    }
};

// CREATE PRODUCT (Admin later)
export const createProduct = async (req, res) => {
    try {
        const { name, price, originalPrice, category, description, stock, createdBy } = req.body;

        if (originalPrice && originalPrice < price) {
            return res.status(400).json({
                msg: "Original price must be greater than or equal to selling price"
            });
        }

        const image = req.file?.path; // Cloudinary URL

        const product = await Product.create({
            name,
            price,
            originalPrice,
            category,
            description,
            stock,
            image,
            createdBy: createdBy || req.user?.id
        });

        res.status(201).json(product);
    } catch (err) {
        console.error("createProduct Error:", err.message, err.stack);
        res.status(500).json({ msg: "Server error" });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ msg: "Product not found" });
        }

        if (product.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ msg: "Not authorized" });
        }

        // Update fields
        const { name, price, originalPrice, category, description, stock } = req.body;

        if (Object.keys(req.body).length === 0 && !req.file) {
            return res.status(400).json({ msg: "No data to update" });
        }

        if (name) product.name = name;
        if (price) product.price = price;
        if (originalPrice) product.originalPrice = originalPrice;
        if (category) product.category = category;
        if (description) product.description = description;
        if (stock) product.stock = stock;

        if (product.originalPrice && Number(product.originalPrice) < Number(product.price)) {
            return res.status(400).json({
                msg: "Original price must be >= price"
            });
        }

        // If new image uploaded
        if (req.file) {
            // delete old image
            const publicId = product.image.split('/').pop().split('.')[0];
            await cloudinary.uploader.destroy(`products/${publicId}`);

            product.image = req.file.path;
        }

        const updatedProduct = await product.save();

        res.json(updatedProduct);

    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ msg: "Product not found" });
        }

        if (product.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ msg: "Not authorized" });
        }

        // Delete image from Cloudinary
        if (product.image) {
            const publicId = product.image
                .split('/')
                .pop()
                .split('.')[0];

            await cloudinary.uploader.destroy(`products/${publicId}`);
        }

        // Delete product from DB
        await product.deleteOne();

        res.json({ msg: "Product deleted successfully" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
};