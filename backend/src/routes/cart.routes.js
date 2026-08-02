import express from 'express';
import { addToCart, getCart, removeFromCart, updateCartItem } from '../controllers/cart.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/add', protect, addToCart);
router.get('/', protect, getCart);
router.delete('/:productId', protect, removeFromCart);
router.put('/update', protect, updateCartItem);

export default router;