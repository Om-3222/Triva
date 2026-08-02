import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createProduct, clearError } from '../store/productStore';
import { toast } from 'react-hot-toast';

const CreateProductPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { isLoading, error } = useSelector((state) => state.product);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        originalPrice: '',
        stock: '',
        category: ['electronics'],
    });

    const [imageFile, setImageFile] = useState(null);

    useEffect(() => {
        return () => {
            dispatch(clearError());
        };
    }, [dispatch]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCategoryChange = (e) => {
        const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
        setFormData((prev) => ({
            ...prev,
            category: selectedOptions,
        }));
    };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(clearError());

        const data = new FormData();
        data.append('name', formData.name);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('originalPrice', formData.originalPrice);
        data.append('stock', formData.stock || 0);

        // Append multiple categories individually
        formData.category.forEach((cat) => {
            data.append('category', cat);
        });

        if (imageFile) {
            data.append('image', imageFile);
        }

        const result = await dispatch(createProduct(data));

        if (result.success) {
            toast.success('Product created successfully!');
            setTimeout(() => {
                navigate('/');
            }, 1500);
        } else {
            toast.error(result.error || 'Failed to create product');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh] w-full py-12 px-4">
            <div className="w-full max-w-2xl p-8 bg-white border border-gray-100 shadow-xl rounded-2xl">
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900">Create Product Listing</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Fill in the details to add a new product to your catalog.
                    </p>
                </div>

                {error && (
                    <div className="p-3 mb-6 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700" htmlFor="name">
                            Product Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Wireless Noise-Cancelling Headphones"
                            required
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-gray-300"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700" htmlFor="description">
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the main features of the product..."
                            required
                            rows="4"
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-gray-300 resize-none"
                        ></textarea>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700" htmlFor="price">
                                Selling Price (₹)
                            </label>
                            <input
                                type="number"
                                id="price"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="0.00"
                                required
                                min="0"
                                step="0.01"
                                className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-gray-300"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700" htmlFor="originalPrice">
                                Original Price (₹)
                            </label>
                            <input
                                type="number"
                                id="originalPrice"
                                name="originalPrice"
                                value={formData.originalPrice}
                                onChange={handleChange}
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                                className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-gray-300"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700" htmlFor="stock">
                                Stock Quantity
                            </label>
                            <input
                                type="number"
                                id="stock"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                placeholder="0"
                                required
                                min="0"
                                className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-gray-300"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700" htmlFor="category">
                            Category
                        </label>
                        <p className="text-xs text-gray-500 mb-2">Hold Ctrl (Windows) or Cmd (Mac) to select multiple</p>
                        <select
                            id="category"
                            name="category"
                            multiple
                            size="5"
                            value={formData.category}
                            onChange={handleCategoryChange}
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-gray-300 bg-white overflow-y-auto"
                        >
                            <option value="electronics">Electronics</option>
                            <option value="fashion">Fashion</option>
                            <option value="furniture">Furniture</option>
                            <option value="mobiles">Mobiles</option>
                            <option value="home">Home</option>
                            <option value="appliances">Appliances</option>
                            <option value="beauty">Beauty</option>
                            <option value="sports">Sports</option>
                            <option value="toys">Toys</option>
                        </select>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700" htmlFor="image">
                            Product Image
                        </label>
                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/*"
                            onChange={handleImageChange}
                            required
                            className="w-full px-4 py-3 text-sm transition-all border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center items-center py-3.5 px-4 text-sm font-semibold text-white transition-all bg-blue-600 rounded-xl hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center">
                                    <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Creating...
                                </div>
                            ) : (
                                'Create Listing'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateProductPage;
