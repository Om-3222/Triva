import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authStore';
import productReducer from './productStore';
import cartReducer from './cartStore';

const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
    cart: cartReducer,
  },
});

export default store;
