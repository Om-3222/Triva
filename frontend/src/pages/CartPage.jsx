import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, updateCartItem, removeFromCart } from '../store/cartStore';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';

function CartPage() {
    const dispatch = useDispatch();
    const { items, total, originalTotal, isLoading, error } = useSelector((state) => state.cart);

    useEffect(() => {
        dispatch(fetchCart());
    }, [dispatch]);

    const handleQuantityChange = (productId, newQuantity) => {
        if (newQuantity < 1) return;
        dispatch(updateCartItem(productId, newQuantity));
    };

    const handleRemove = (productId) => {
        dispatch(removeFromCart(productId));
    };

    return (
        <div className="w-full min-h-screen bg-gray-50 flex flex-col py-10 px-4 sm:px-6 md:px-10">
            <div className="max-w-5xl mx-auto w-full flex flex-col gap-6">
                <h1 className="text-3xl text-gray-900 tracking-tight mb-2">Shopping Cart</h1>

                {isLoading && items.length === 0 ? (
                    <Loading />
                ) : error ? (
                    <div className="p-6 bg-red-50 border border-red-200 text-red-600 rounded-2xl shadow-sm font-medium">
                        {error}
                    </div>
                ) : items.length === 0 ? (
                    <div className="bg-white rounded-3xl shadow-sm p-16 flex flex-col items-center justify-center border border-gray-100">
                        <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <img src="/icons/cart-empty.svg" alt="Empty Cart" className="w-16 h-16 opacity-50" />
                        </div>
                        <h3 className="text-2xl font-semibold text-gray-800 mb-3">Your cart is empty</h3>
                        <p className="text-gray-500 mb-8 text-center max-w-md text-lg">Looks like you haven't added anything yet. Explore our products and find something you love!</p>
                        <Link to="/" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 hover:shadow-lg transition-all" >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col gap-6">
                        {/* Cart Items List */}
                        <div className="flex flex-col gap-5">
                            {items.map((item) => (
                                <div key={item.productId} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col sm:flex-row items-stretch gap-6">
                                    {/* Image Left Side */}
                                    <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 shadow-inner block flex-none">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-contain object-center"
                                            onError={(e) => { e.target.src = 'https://via.placeholder.com/200?text=No+Image'; }}
                                        />
                                    </div>

                                    {/* Data Right Side */}
                                    <div className="flex-1 w-full flex flex-col justify-between py-1">

                                        {/* Top: Name & Unit Price */}
                                        <div className="flex justify-between items-start gap-4">
                                            <div>
                                                <h3 className="text-xl font-semibold text-gray-800 line-clamp-1 leading-snug">{item.name}</h3>
                                                {item.description && (
                                                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                                                )}
                                            </div>
                                            <p className="text-lg font-semibold text-gray-900 shrink-0">₹{Number(item.price).toLocaleString('en-IN')}</p>
                                        </div>

                                        {/* Bottom: Quantity & Subtotal */}
                                        <div className="flex flex-wrap items-end justify-between mt-6 gap-6">

                                            {/* Quantity Control */}
                                            <div className="flex flex-col gap-2">
                                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Quantity</p>
                                                <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                                    <button
                                                        className="cursor-pointer w-12 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:text-black transition-colors font-bold text-lg"
                                                        onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        -
                                                    </button>
                                                    <span className="w-12 h-10 flex items-center justify-center font-bold bg-white text-gray-900 border-x border-gray-200">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        className="cursor-pointer w-12 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:text-black transition-colors font-bold text-lg"
                                                        onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-8">
                                                {/* Subtotal */}
                                                <div className="text-right">
                                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Subtotal</p>
                                                    <p className="text-xl font-semibold text-gray-900 tracking-tight">₹{Number(item.subtotal).toLocaleString('en-IN')}</p>
                                                </div>

                                                {/* Trash/Remove */}
                                                <button
                                                    onClick={() => handleRemove(item.productId)}
                                                    className="cursor-pointer p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all shadow-sm border border-gray-100 self-end"
                                                    title="Remove from cart"
                                                >
                                                    <img src="/icons/trash.svg" alt="Remove item" className="w-6 h-6" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary & Total at the end of the page */}
                        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 py-6 border-t border-gray-200 mt-2">
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2 mb-1">
                                    <p className="text-gray-500 text-sm font-medium">Original Total:</p>
                                    <p className="text-gray-400 text-sm font-medium line-through">₹{Number(originalTotal || 0).toLocaleString('en-IN')}</p>
                                </div>
                                <p className="text-gray-500 text-sm font-medium">Cart Total</p>
                                <div className="flex items-end gap-3 mt-1">
                                    <p className="text-2xl font-semibold text-gray-900 tracking-tight leading-none">₹{Number(total).toLocaleString('en-IN')}</p>
                                    {originalTotal > total && (
                                        <p className="text-sm font-bold text-green-600 mb-0.5 leading-none bg-green-50 px-2 py-0.5 rounded-md border border-green-200">
                                            Saved ₹{Number(originalTotal - total).toLocaleString('en-IN')}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                <Link to="/" className="px-6 py-2.5 text-gray-600 font-medium bg-gray-100 hover:bg-gray-200 rounded-lg transition text-center w-full sm:w-auto">
                                    Continue Shopping
                                </Link>
                                <Link to="/checkout" className="cursor-pointer px-8 py-2.5 bg-gray-900 text-white font-medium rounded-lg shadow-sm hover:bg-gray-850 hover:shadow transition text-center w-full sm:w-auto">
                                    Checkout
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CartPage;
