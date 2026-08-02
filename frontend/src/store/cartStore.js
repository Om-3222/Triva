import { createSlice } from '@reduxjs/toolkit';
import api from '../config/axiosConfig';

const initialState = {
    items: [],
    total: 0,
    originalTotal: 0,
    isLoading: false,
    error: null,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        cartStart: (state) => {
            state.isLoading = true;
            state.error = null;
        },
        cartSuccess: (state, action) => {
            state.isLoading = false;
            state.items = action.payload.items || [];
            state.total = action.payload.total || 0;
            state.originalTotal = action.payload.originalTotal || 0;
        },
        cartFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        clearCartError: (state) => {
            state.error = null;
        }
    }
});

export const { cartStart, cartSuccess, cartFailure, clearCartError } = cartSlice.actions;

// --- Thunks for API Calls ---

// 1. Get Cart
export const fetchCart = () => async (dispatch) => {
    dispatch(cartStart());
    try {
        const response = await api.get('/cart');
        dispatch(cartSuccess(response.data));
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(cartFailure(errorMsg));
    }
};

// 2. Add to Cart
export const addToCart = (productId, quantity = 1) => async (dispatch) => {
    dispatch(cartStart());
    try {
        const response = await api.post('/cart/add', { productId, quantity });
        dispatch(cartSuccess(response.data));
        return { success: true };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(cartFailure(errorMsg));
        return { success: false, error: errorMsg };
    }
};

// 3. Update Cart Item
export const updateCartItem = (productId, quantity) => async (dispatch) => {
    dispatch(cartStart());
    try {
        const response = await api.put('/cart/update', { productId, quantity });
        dispatch(cartSuccess(response.data));
        return { success: true };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(cartFailure(errorMsg));
        return { success: false, error: errorMsg };
    }
};

// 4. Remove From Cart
export const removeFromCart = (productId) => async (dispatch) => {
    dispatch(cartStart());
    try {
        const response = await api.delete(`/cart/${productId}`);
        dispatch(cartSuccess(response.data));
        return { success: true };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(cartFailure(errorMsg));
        return { success: false, error: errorMsg };
    }
};

export default cartSlice.reducer;
