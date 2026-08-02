import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, updateProduct, clearError } from '../store/productStore';
import { toast } from 'react-hot-toast';

const CATEGORIES = [
    'electronics', 'fashion', 'furniture', 'mobiles', 'home',
    'appliances', 'beauty', 'sports', 'toys'
];

const UpdatePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { currentProduct: product, isLoading, error } = useSelector((state) => state.product);
    const { userId } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        originalPrice: '',
        stock: '',
        category: [],
    });

    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => {
        dispatch(fetchProductById(id));
        return () => { dispatch(clearError()); };
    }, [dispatch, id]);

    useEffect(() => {
        if (product && product._id === id) {
            const timeoutId = setTimeout(() => {
                setFormData({
                    name: product.name || '',
                    description: product.description || '',
                    price: product.price || '',
                    originalPrice: product.originalPrice || '',
                    stock: product.stock || 0,
                    category: Array.isArray(product.category) ? product.category : [product.category].filter(Boolean),
                });
                setImagePreview(product.image || '');
                setImageFile(null);
            }, 0);
            return () => clearTimeout(timeoutId);
        }
    }, [product, id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCategoryChange = (e) => {
        const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
        setFormData(prev => ({ ...prev, category: selectedOptions }));
    };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append('name', formData.name);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('originalPrice', formData.originalPrice);
        data.append('stock', formData.stock);

        formData.category.forEach(cat => {
            data.append('category', cat);
        });

        if (imageFile) {
            data.append('image', imageFile);
        }

        const result = await dispatch(updateProduct(id, data));

        if (result.success) {
            toast.success('Product updated successfully!');
            setTimeout(() => {
                navigate(`/product/${id}`);
            }, 1000);
        } else {
            toast.error(result.error || 'Failed to update product');
        }
    };

    if (isLoading && (!product || product._id !== id)) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error && (!product || product._id !== id)) {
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

    // Authorization Guard
    if (!isLoading && product && product._id === id && product.createdBy !== userId) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="bg-red-50 p-6 rounded-full mb-4 border border-red-100">
                    <img src="/icons/error.svg" alt="Error" className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Access Denied</h2>
                <p className="text-gray-500 mb-8 max-w-md">
                    You do not have permission to edit this product.
                </p>
                <div className="flex gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium cursor-pointer"
                    >
                        Go Back
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-sm cursor-pointer"
                    >
                        Return Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex justify-center py-10 px-4 w-full">
            <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center mb-8">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="mr-4 p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition cursor-pointer"
                    >
                        <img src="/icons/back.svg" alt="Back" className="w-6 h-6" />
                    </button>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Edit Product</h2>
                        <p className="text-gray-500 text-sm mt-1">Update your product listing information below.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col space-y-6">

                    {/* Image Preview & Upload in single column */}
                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Product Image</label>
                        {imagePreview && (
                            <div className="flex justify-center w-full mb-2 bg-gray-50 rounded-xl py-4 border border-gray-100">
                                <img
                                    src={imagePreview}
                                    alt="Product Preview"
                                    className="h-64 object-contain rounded-lg shadow-sm"
                                />
                            </div>
                        )}
                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer border border-gray-200 rounded-xl"
                        />
                    </div>

                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-semibold text-gray-700" htmlFor="name">
                            Product Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-semibold text-gray-700" htmlFor="description">
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows="4"
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                        ></textarea>
                    </div>

                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-semibold text-gray-700" htmlFor="price">
                            Selling Price (₹)
                        </label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            required
                            min="0"
                            step="0.01"
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-semibold text-gray-700" htmlFor="originalPrice">
                            Original Price (₹)
                        </label>
                        <input
                            type="number"
                            id="originalPrice"
                            name="originalPrice"
                            value={formData.originalPrice}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-semibold text-gray-700" htmlFor="stock">
                            Stock Quantity
                        </label>
                        <input
                            type="number"
                            id="stock"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            required
                            min="0"
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-semibold text-gray-700" htmlFor="category">
                            Category
                        </label>
                        <p className="text-xs text-gray-500 mb-1">Hold Ctrl (Windows) or Cmd (Mac) to select multiple</p>
                        <select
                            id="category"
                            name="category"
                            multiple
                            size="4"
                            value={formData.category}
                            onChange={handleCategoryChange}
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white overflow-y-auto"
                        >
                            {CATEGORIES.map(c => (
                                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                            ))}
                        </select>
                    </div>

                    <div className="pt-6">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center items-center py-4 px-4 text-sm font-bold text-white transition-all bg-blue-600 rounded-xl hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer shadow-sm"
                        >
                            {isLoading ? 'Saving Changes...' : 'Save Product'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default UpdatePage;
