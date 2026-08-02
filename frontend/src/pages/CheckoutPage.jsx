import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchCart } from '../store/cartStore';
import api from '../config/axiosConfig';
import { toast } from 'react-hot-toast';
import Loading from '../components/Loading';

function CheckoutPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isAuthenticated } = useSelector((state) => state.auth);
    const { items, total } = useSelector((state) => state.cart);

    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Fetch saved addresses
    const fetchAddresses = async () => {
        setIsLoadingAddresses(true);
        try {
            const response = await api.get('/address');
            const addrList = response.data.addresses || [];
            setAddresses(addrList);
            // Auto-select first address if available
            if (addrList.length > 0) {
                setSelectedAddressId(addrList[0]._id);
            }
        } catch (error) {
            console.error("Error fetching addresses:", error);
            toast.error("Failed to load delivery addresses");
        } finally {
            setIsLoadingAddresses(false);
        }
    };

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        dispatch(fetchCart());
        fetchAddresses();
    }, [isAuthenticated, dispatch, navigate]);

    // Calculate delivery and grand total
    const deliveryFee = total >= 500 || total === 0 ? 0 : 49;
    const grandTotal = total + deliveryFee;

    const handlePayment = async () => {
        if (!selectedAddressId) {
            toast.error("Please select a delivery address");
            return;
        }

        setIsProcessing(true);

        try {
            // Simulate payment processing delay (e.g., 2 seconds)
            await new Promise((resolve) => setTimeout(resolve, 2000));

            // Clear database cart items one by one
            for (const item of items) {
                await api.delete(`/cart/${item.productId}`);
            }

            // Sync local store
            dispatch(fetchCart());
            setIsSuccess(true);
            toast.success("Order placed successfully!");
        } catch (error) {
            console.error("Checkout payment error:", error);
            toast.error("Payment failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center py-10 px-4">
                <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 sm:p-12 max-w-md w-full text-center flex flex-col items-center animate-fadeIn">
                    <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 text-green-500 animate-bounce">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-12 h-12">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
                    <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                        Thank you for your purchase. Your payment was processed successfully, and we have received your order details.
                    </p>
                    <Link
                        to="/"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-6 rounded-xl shadow-md transition duration-200 block text-center cursor-pointer"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-gray-50 flex flex-col py-10 px-4 sm:px-6 md:px-10">
            <div className="max-w-4xl mx-auto w-full flex flex-col gap-8">

                {/* Header */}
                <div className="border-b border-gray-200 pb-5">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                        <Link to="/cart" className="hover:text-blue-600 hover:underline">Cart</Link>
                        <span>/</span>
                        <span className="text-gray-900 font-medium">Checkout</span>
                    </div>
                    <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">Checkout</h1>
                </div>

                {items.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center flex flex-col items-center">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Your Cart is Empty</h3>
                        <p className="text-gray-500 mb-6 text-sm">Please add items to your cart before proceeding to checkout.</p>
                        <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-xl transition duration-200">
                            Go to Shop
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col gap-6">

                        {/* SECTION 1: ADDRESS SELECTION FIRST */}
                        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col gap-4">
                            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold">1</span>
                                    Select Delivery Address
                                </h2>
                                <Link to="/address" className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-1">
                                    Manage Addresses
                                </Link>
                            </div>

                            {isLoadingAddresses ? (
                                <Loading />
                            ) : addresses.length === 0 ? (
                                <div className="p-8 border-2 border-dashed border-gray-200 rounded-xl text-center flex flex-col items-center gap-3">
                                    <p className="text-gray-500 text-sm font-medium">No saved addresses found.</p>
                                    <Link to="/address" className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 px-4 rounded-lg shadow-sm transition">
                                        Add New Address
                                    </Link>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {addresses.map((addr) => (
                                        <div
                                            key={addr._id}
                                            onClick={() => setSelectedAddressId(addr._id)}
                                            className={`cursor-pointer rounded-xl border p-4 transition-all duration-200 relative flex flex-col justify-between ${selectedAddressId === addr._id
                                                ? 'border-blue-600 bg-blue-50/20 shadow-sm ring-1 ring-blue-600/35'
                                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                                }`}
                                        >
                                            <div className="flex items-start justify-between gap-3 mb-2">
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="radio"
                                                        name="checkout-address"
                                                        checked={selectedAddressId === addr._id}
                                                        onChange={() => setSelectedAddressId(addr._id)}
                                                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                                    />
                                                    <span className="font-bold text-gray-900 text-sm">{addr.name}</span>
                                                </div>
                                                <span className="bg-gray-100 text-gray-500 text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase">
                                                    Home/Office
                                                </span>
                                            </div>
                                            <p className="text-gray-600 text-xs leading-relaxed pl-6">{addr.address}</p>
                                            <p className="text-gray-600 text-xs leading-relaxed pl-6 mt-0.5">
                                                {addr.city}, {addr.state} - <span className="font-semibold text-gray-800">{addr.pin}</span>
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* SECTION 2: BILL SUMMARY SECOND */}
                        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col gap-6">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-3">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold">2</span>
                                Order & Bill Summary
                            </h2>

                            {/* Cart Items breakdown */}
                            <div className="flex flex-col gap-4 max-h-60 overflow-y-auto pr-1">
                                {items.map((item) => (
                                    <div key={item.productId} className="flex justify-between items-center gap-4 py-2 border-b border-gray-50 last:border-0">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 p-1 flex-shrink-0 overflow-hidden">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-contain object-center"
                                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/100?text=No+Img'; }}
                                                />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold text-gray-800 line-clamp-1">{item.name}</h4>
                                                <p className="text-xs text-gray-400">Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</p>
                                            </div>
                                        </div>
                                        <p className="text-sm font-bold text-gray-900 shrink-0">
                                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Detailed Bill Summary (Pricing) */}
                            <div className="bg-gray-50/75 rounded-2xl border border-gray-100 p-5 mt-2 flex flex-col gap-3">
                                <div className="flex justify-between text-sm text-gray-500 font-medium">
                                    <span>Items Subtotal</span>
                                    <span className="text-gray-900">₹{total.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500 font-medium">
                                    <span>Delivery Charges</span>
                                    <span className={deliveryFee === 0 ? "text-green-600 font-bold" : "text-gray-900"}>
                                        {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                                    </span>
                                </div>
                                {deliveryFee > 0 && (
                                    <p className="text-[11px] text-gray-400 font-medium -mt-1">
                                        Add ₹{Number(500 - total).toLocaleString('en-IN')} more to get FREE Delivery
                                    </p>
                                )}
                                <div className="border-t border-gray-200 my-2 pt-3 flex justify-between items-end">
                                    <div>
                                        <p className="text-base font-bold text-gray-950">Grand Total</p>
                                        <p className="text-[10px] text-gray-400 font-medium">Includes all taxes & duties</p>
                                    </div>
                                    <p className="text-xl font-bold text-blue-600 tracking-tight leading-none">
                                        ₹{grandTotal.toLocaleString('en-IN')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* SECTION 3: PAYMENT BUTTON AT LAST */}
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handlePayment}
                                disabled={isProcessing || addresses.length === 0 || !selectedAddressId}
                                className={`w-full text-white font-bold py-4 px-6 rounded-2xl shadow-md transition duration-200 flex items-center justify-center gap-2 ${isProcessing || addresses.length === 0 || !selectedAddressId
                                    ? 'bg-gray-400 cursor-not-allowed shadow-none'
                                    : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg cursor-pointer'
                                    }`}
                            >
                                {isProcessing ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing Payment...
                                    </>
                                ) : (
                                    <>
                                        Place Order & Pay ₹{grandTotal.toLocaleString('en-IN')}
                                    </>
                                )}
                            </button>

                            {(!selectedAddressId && addresses.length > 0) && (
                                <p className="text-center text-xs text-red-500 font-medium">
                                    * Please select a delivery address to complete your order.
                                </p>
                            )}
                            {addresses.length === 0 && (
                                <p className="text-center text-xs text-red-500 font-medium">
                                    * You must add an address before you can proceed with checkout.
                                </p>
                            )}
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}

export default CheckoutPage;
