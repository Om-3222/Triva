import { createSlice } from '@reduxjs/toolkit';
import api from '../config/axiosConfig';

const initialState = {
    products: [],
    currentProduct: null,
    isLoading: false,
    error: null,
    minPrice: 0,
    maxPrice: 100000,
};

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        productStart: (state) => {
            state.isLoading = true;
            state.error = null;
        },
        fetchProductsSuccess: (state, action) => {
            state.isLoading = false;
            state.products = action.payload;
        },
        fetchProductSuccess: (state, action) => {
            state.isLoading = false;
            state.currentProduct = action.payload;
        },
        createProductSuccess: (state, action) => {
            state.isLoading = false;
            state.products.push(action.payload);
        },
        updateProductSuccess: (state, action) => {
            state.isLoading = false;
            const index = state.products.findIndex(p => p._id === action.payload._id);
            if (index !== -1) {
                state.products[index] = action.payload;
            }
            if (state.currentProduct && state.currentProduct._id === action.payload._id) {
                state.currentProduct = action.payload;
            }
        },
        deleteProductSuccess: (state, action) => {
            state.isLoading = false;
            state.products = state.products.filter(p => p._id !== action.payload);
            if (state.currentProduct && state.currentProduct._id === action.payload) {
                state.currentProduct = null;
            }
        },
        productFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        clearCurrentProduct: (state) => {
            state.currentProduct = null;
        },
        clearError: (state) => {
            state.error = null;
        },
        setPriceRange: (state, action) => {
            state.minPrice = action.payload.min;
            state.maxPrice = action.payload.max;
        }
    }
});

export const {
    productStart,
    fetchProductsSuccess,
    fetchProductSuccess,
    createProductSuccess,
    updateProductSuccess,
    deleteProductSuccess,
    productFailure,
    clearCurrentProduct,
    clearError,
    setPriceRange
} = productSlice.actions;

// Thunks
export const fetchProducts = (search = '', category = '', minPrice = '', maxPrice = '', sort = '') => async (dispatch) => {
    dispatch(productStart());
    try {
        let queryParams = [];
        if (search) queryParams.push(`search=${encodeURIComponent(search)}`);
        if (category) queryParams.push(`category=${encodeURIComponent(category)}`);
        if (minPrice !== '') queryParams.push(`minPrice=${encodeURIComponent(minPrice)}`);
        if (maxPrice !== '') queryParams.push(`maxPrice=${encodeURIComponent(maxPrice)}`);
        if (sort !== '') queryParams.push(`sort=${encodeURIComponent(sort)}`);

        const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
        const response = await api.get(`/products${queryString}`);

        dispatch(fetchProductsSuccess(response.data));
        return { success: true, data: response.data };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(productFailure(errorMsg));
        return { success: false, error: errorMsg };
    }
};

export const fetchProductById = (id) => async (dispatch) => {
    dispatch(productStart());
    try {
        const response = await api.get(`/products/${id}`);
        dispatch(fetchProductSuccess(response.data));
        return { success: true, data: response.data };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(productFailure(errorMsg));
        return { success: false, error: errorMsg };
    }
};

export const createProduct = (productData) => async (dispatch) => {
    dispatch(productStart());
    try {
        // Automatically handles FormData if productData is FormData, 
        // since Axios removes standard JSON headers and uses multipart/form-data
        const response = await api.post('/products', productData);
        dispatch(createProductSuccess(response.data));
        return { success: true, data: response.data };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(productFailure(errorMsg));
        return { success: false, error: errorMsg };
    }
};

export const updateProduct = (id, productData) => async (dispatch) => {
    dispatch(productStart());
    try {
        const response = await api.put(`/products/${id}`, productData);
        dispatch(updateProductSuccess(response.data));
        return { success: true, data: response.data };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(productFailure(errorMsg));
        return { success: false, error: errorMsg };
    }
};

export const deleteProduct = (id) => async (dispatch) => {
    dispatch(productStart());
    try {
        await api.delete(`/products/${id}`);
        dispatch(deleteProductSuccess(id));
        return { success: true };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(productFailure(errorMsg));
        return { success: false, error: errorMsg };
    }
};

export default productSlice.reducer;
