import { createSlice } from '@reduxjs/toolkit';
import api from '../config/axiosConfig';

// 1. Initial State
const initialState = {
    userInfo: {},
    isAuthenticated: false,
    isLoading: false,
    error: null,
    sessionInitialized: false,
};

// 2. Create the slice (Simple reducers)
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        authStart: (state) => {
            state.isLoading = true;
            state.error = null;
        },
        authSuccess: (state, action) => {
            state.isLoading = false;
            state.isAuthenticated = true;
            state.userInfo = action.payload;
            state.sessionInitialized = true;
        },
        authFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload; // We expect the error message to be passed here
            state.sessionInitialized = true;
        },
        logoutSuccess: (state) => {
            state.userInfo = {};
            state.isAuthenticated = false;
        },
        registerSuccess: (state) => {
            state.isLoading = false;
        },
        clearError: (state) => {
            state.error = null;
        },
        authFinish: (state) => {
            state.isLoading = false;
            state.sessionInitialized = true;
        },
    },
});

// Export the simple actions
export const { authStart, authSuccess, authFailure, logoutSuccess, registerSuccess, clearError, authFinish } = authSlice.actions;

// 3. Simple Async Functions (Thunks) using our custom Axios instance
// These functions are called from your React components and dispatch the actions above

export const loginUser = (userData) => async (dispatch) => {
    dispatch(authStart()); // Set loading to true
    try {
        const response = await api.post('/auth/login', userData, {
            withCredentials: true
        });

        dispatch(authSuccess({ userInfo: response.data }));
        return { success: true };
    } catch (error) {
        // Axios neatly packages server errors inside error.response.data
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(authFailure(errorMsg)); // Save error message
        return { success: false };
    }
};

export const registerUser = (userData) => async (dispatch) => {
    dispatch(authStart()); // Set loading to true
    try {
        await api.post('/auth/register', userData);
        dispatch(registerSuccess()); // Turn off loading state
        return { success: true };
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(authFailure(errorMsg)); // Save error message
        return { success: false };
    }
};

export const logoutUser = () => async (dispatch) => {
    try {
        await api.post('/auth/logout', {}, {
            withCredentials: true
        });
        dispatch(logoutSuccess());
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(authFailure(errorMsg));
    }
};

export const getUserInfo = () => async (dispatch) => {
    try {
        const response = await api.get('/auth/me', {
            withCredentials: true
        });
        dispatch(authSuccess(response.data));
        return { success: true }
    } catch (error) {
        const errorMsg = error.response?.data?.msg || error.response?.data?.message || error.message;
        dispatch(authFailure(errorMsg));
        return { success: false };
    }
}

export const checkSession = () => async (dispatch) => {
    try {
        const response = await api.get('/auth/me', {
            withCredentials: true
        });
        dispatch(authSuccess(response.data));
        return { success: true };
    } catch (error) {
        dispatch(authFinish());
        return { success: false };
    }
};

// Export the reducer by default
export default authSlice.reducer;