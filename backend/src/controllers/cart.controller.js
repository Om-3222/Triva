// controllers/cart.controller.js

import Cart from '../models/cart.model.js';
import Product from '../models/product.model.js';

export const addToCart = async (req, res) => {
    try {
        const userId = req.user.id; // from auth middleware
        const { productId, quantity } = req.body;

        // Check product exists
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ msg: "Product not found" });
        }

        // Find user's cart
        let cart = await Cart.findOne({ user: userId });

        // If no cart → create one
        if (!cart) {
            cart = await Cart.create({
                user: userId,
                items: [{
                    product: productId,
                    quantity: quantity || 1
                }]
            });
        } else {
            // Check if product already in cart
            const itemIndex = cart.items.findIndex(
                item => item.product.toString() === productId
            );

            if (itemIndex > -1) {
                // Product exists → increase quantity
                cart.items[itemIndex].quantity += quantity || 1;
            } else {
                // New product → push
                cart.items.push({
                    product: productId,
                    quantity: quantity || 1
                });
            }

            await cart.save();
        }

        // Populate and format the cart response
        await cart.populate('items.product');

        const formattedItems = cart.items.map(item => ({
            productId: item.product._id,
            name: item.product.name,
            description: item.product.description,
            price: item.product.price,
            originalPrice: item.product.originalPrice || item.product.price,
            image: item.product.image,
            quantity: item.quantity,
            subtotal: item.product.price * item.quantity,
            originalSubtotal: (item.product.originalPrice || item.product.price) * item.quantity
        }));

        const total = formattedItems.reduce((acc, item) => acc + item.subtotal, 0);
        const originalTotal = formattedItems.reduce((acc, item) => acc + item.originalSubtotal, 0);

        res.json({
            items: formattedItems,
            total,
            originalTotal
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
};

export const getCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await Cart.findOne({ user: userId })
            .populate('items.product'); // important


        // If no cart
        if (!cart) {
            return res.json({ items: [], total: 0 });
        }

        const formattedItems = cart.items.map(item => ({
            productId: item.product._id,
            name: item.product.name,
            description: item.product.description,
            price: item.product.price,
            originalPrice: item.product.originalPrice || item.product.price,
            image: item.product.image,
            quantity: item.quantity,
            subtotal: item.product.price * item.quantity,
            originalSubtotal: (item.product.originalPrice || item.product.price) * item.quantity
        }));

        const total = formattedItems.reduce((acc, item) => acc + item.subtotal, 0);
        const originalTotal = formattedItems.reduce((acc, item) => acc + item.originalSubtotal, 0);

        res.json({
            items: formattedItems,
            total,
            originalTotal
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
};

export const removeFromCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.params;

        // Find cart
        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({ msg: "Cart not found" });
        }

        //  Check if product exists in cart
        const itemExists = cart.items.some(
            item => item.product.toString() === productId
        );

        if (!itemExists) {
            return res.status(404).json({ msg: "Product not in cart" });
        }

        //  Remove item
        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        await cart.save();

        await cart.populate('items.product');

        const formattedItems = cart.items.map(item => ({
            productId: item.product._id,
            name: item.product.name,
            description: item.product.description,
            price: item.product.price,
            originalPrice: item.product.originalPrice || item.product.price,
            image: item.product.image,
            quantity: item.quantity,
            subtotal: item.product.price * item.quantity,
            originalSubtotal: (item.product.originalPrice || item.product.price) * item.quantity
        }));

        const total = formattedItems.reduce((acc, item) => acc + item.subtotal, 0);
        const originalTotal = formattedItems.reduce((acc, item) => acc + item.originalSubtotal, 0);

        res.json({
            items: formattedItems,
            total,
            originalTotal
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
};

export const updateCartItem = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        // Validate quantity
        if (quantity < 1) {
            return res.status(400).json({
                msg: "Quantity must be at least 1"
            });
        }

        // Find cart
        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({ msg: "Cart not found" });
        }

        // Find item
        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex === -1) {
            return res.status(404).json({ msg: "Product not in cart" });
        }

        // Update quantity
        cart.items[itemIndex].quantity = quantity;

        await cart.save();

        await cart.populate('items.product');

        const formattedItems = cart.items.map(item => ({
            productId: item.product._id,
            name: item.product.name,
            description: item.product.description,
            price: item.product.price,
            originalPrice: item.product.originalPrice || item.product.price,
            image: item.product.image,
            quantity: item.quantity,
            subtotal: item.product.price * item.quantity,
            originalSubtotal: (item.product.originalPrice || item.product.price) * item.quantity
        }));

        const total = formattedItems.reduce((acc, item) => acc + item.subtotal, 0);
        const originalTotal = formattedItems.reduce((acc, item) => acc + item.originalSubtotal, 0);

        res.json({
            items: formattedItems,
            total,
            originalTotal
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
};