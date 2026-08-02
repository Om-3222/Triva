import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, clearCurrentProduct } from '../store/productStore';
import { addToCart, fetchCart } from '../store/cartStore';
import { toast } from 'react-hot-toast';
import DeleteProduct from '../components/DeleteProduct';
import UpdateProduct from '../components/UpdateProduct';

const ViewPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { currentProduct: product, isLoading, error } = useSelector((state) => state.product);
    const { userInfo, isAuthenticated } = useSelector((state) => state.auth);
    const { items: cartItems } = useSelector((state) => state.cart || { items: [] });

    const isInCart = (cartItems || []).some(item => item.productId === id);

    const handleAddToCart = async () => {
        if (product.stock === 0) return;
        const result = await dispatch(addToCart(product._id, 1));
        if (result.success) {
            toast.success("Added to cart successfully!");
        } else {
            toast.error(result.error || "Failed to add to cart");
        }
    };

    useEffect(() => {
        if (id) {
            dispatch(fetchProductById(id));
            if (isAuthenticated) {
                dispatch(fetchCart());
            }
        }

        // Cleanup when leaving page
        return () => {
            dispatch(clearCurrentProduct());
        };
    }, [dispatch, id, isAuthenticated]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <p className="text-red-500 font-semibold text-lg mb-4">{error}</p>
                <button
                    onClick={() => navigate('/')}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    // Still mounting/loading initially when product is null but isLoading flag hasn't tripped
    if (!product) {
        return null;
    }


    const isOwner = userInfo._id && product && userInfo._id === product.createdBy;

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl mt-6 mb-12 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-end items-center mb-6">


                {isOwner && (
                    <div className="flex gap-3">
                        <UpdateProduct product={product} />
                        <DeleteProduct productId={product._id} productName={product.name} />
                    </div>
                )}
            </div>

            <div className="flex flex-col md:flex-row gap-10 md:gap-16">
                {/* Left Side: Image */}
                <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-50 rounded-2xl p-6 relative overflow-hidden group">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto max-h-[500px] object-contain transform group-hover:scale-105 transition duration-500"
                    />
                    {product.stock <= 5 && product.stock > 0 && (
                        <div className="absolute top-4 left-4 bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full border border-orange-200 shadow-sm">
                            Only {product.stock} left in stock!
                        </div>
                    )}
                    {product.stock === 0 && (
                        <div className="absolute top-4 left-4 bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full border border-red-200 shadow-sm">
                            Out of Stock
                        </div>
                    )}
                </div>

                {/* Right Side: Info details */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                    {/* Category Label */}
                    <div className="flex gap-2 flex-wrap mb-4">
                        {(Array.isArray(product.category) ? product.category : [product.category]).map((cat, idx) => (
                            <span key={idx} className="bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100 shadow-sm">
                                {cat || "General"}
                            </span>
                        ))}
                    </div>

                    <h1 className="text-2xl font-semibold text-gray-900 leading-tight">
                        {product.name}
                    </h1>

                    <p className="text-gray-500 text-sm mb-6 border-b border-gray-100 pb-4">
                    </p>

                    <div className="flex items-end gap-3 mb-6">
                        <span className="text-2xl font-semibold text-gray-900 tracking-tight">
                            ₹{product.price ? product.price.toLocaleString('en-IN') : '0.00'}
                        </span>
                        {/* Fake Original price and discount visual style */}
                        <span className="text-md text-gray-400 line-through font-medium tracking-tight">
                            ₹{product.originalPrice ? product.originalPrice.toLocaleString('en-IN') : '0.00'}
                        </span>
                        <span className="text-green-600 font-semibold ml-2 tracking-tight bg-green-50 px-2 py-0.5 rounded-md text-sm border border-green-200">
                            {((product.originalPrice - product.price) / product.originalPrice * 100).toFixed(0)}% OFF
                        </span>
                    </div>

                    <div className="mb-4">
                        <h3 className="text-sm font-semibold text-gray-900 mb-1 uppercase tracking-wide">Description</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {product.description || "No description provided."}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-6 border-t border-gray-100">
                        {isInCart ? (
                            <button
                                onClick={() => navigate('/cart')}
                                className="flex-1 py-2 px-2 rounded-xl text-white font-bold text-md shadow-lg transition-colors duration-100 bg-green-600 hover:bg-green-700 cursor-pointer text-center flex justify-center items-center"
                            >
                                View Cart
                            </button>
                        ) : (
                            <button
                                disabled={product.stock === 0}
                                onClick={handleAddToCart}
                                className={`flex-1 py-2 px-2 rounded-xl text-white font-bold text-md shadow-lg transition-colors duration-100 ${product.stock === 0 ? 'bg-gray-400 cursor-not-allowed shadow-none' : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'}`}
                            >
                                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                        )}
                        <button
                            disabled={product.stock === 0}
                            className={`flex-1 py-2 px-2 rounded-xl font-bold text-md border-2 transition-colors duration-100 flex justify-center items-center ${product.stock === 0 ? 'border-gray-200 text-gray-400 cursor-not-allowed' : 'border-blue-600 text-blue-600 hover:bg-blue-50 cursor-pointer'}`}
                        >
                            Buy Now
                        </button>
                    </div>

                    {/* Meta info tags */}
                    <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-100 text-sm">
                        <div className="flex items-center text-gray-600">
                            1 Year Warranty
                        </div>
                        <div className="flex items-center text-gray-600">
                            Free Delivery
                        </div>
                        <div className="flex items-center text-gray-600">
                            10 Days Return
                        </div>
                        <div className="flex items-center text-green-700 font-medium">
                            In Stock ({product.stock})
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewPage;
