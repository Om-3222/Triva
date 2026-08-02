import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { checkSession } from './store/authStore'
import Loading from './components/Loading'
import Layout from './pages/Layout'
import ForYouPage from './pages/ForYouPage'
import CategoryPage from './pages/CategoryPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import CreateProductPage from './pages/CreateProductPage'
import UpdatePage from './pages/UpdatePage'
import ViewPage from './pages/ViewPage'
import CartPage from './pages/CartPage'
import SearchResultPage from './pages/SearchResultPage'
import ProfilePage from './pages/ProfilePage'
import AddressPage from './pages/AddressPage'
import CheckoutPage from './pages/CheckoutPage'
import { Toaster } from 'react-hot-toast'

function App() {
    const dispatch = useDispatch()
    const { sessionInitialized } = useSelector((state) => state.auth)

    useEffect(() => {
        dispatch(checkSession())
    }, [dispatch])

    if (!sessionInitialized) {
        return <Loading message="Initializing Session..." />
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout children={<ForYouPage />} />} />
                <Route path="/category/:categoryName" element={<Layout children={<CategoryPage />} />} />
                <Route path="/search" element={<Layout children={<SearchResultPage />} />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/create-product" element={<CreateProductPage />} />
                <Route path="/edit-product/:id" element={<UpdatePage />} />
                <Route path="/product/:id" element={<ViewPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/profile" element={<Layout children={<ProfilePage />} />} />
                <Route path="/address" element={<Layout children={<AddressPage />} />} />
                <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>
            <Toaster position="top-center" reverseOrder={false} />
        </BrowserRouter>
    )
}

export default App