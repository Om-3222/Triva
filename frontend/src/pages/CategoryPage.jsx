import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productStore';
import Card from '../components/Card';

function CategoryPage() {
    const { categoryName } = useParams();
    const dispatch = useDispatch();
    const { products, isLoading, error } = useSelector((state) => state.product);

    useEffect(() => {
        if (categoryName) {
            dispatch(fetchProducts('', categoryName));
        }
    }, [dispatch, categoryName]);

    return (
        <div className="w-full flex flex-col p-6 min-h-screen bg-white">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 capitalize">{categoryName} Products</h2>

            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <p className="text-gray-500 animate-pulse">Loading {categoryName}...</p>
                </div>
            ) : error ? (
                <div className="p-4 bg-red-50 text-red-600 rounded-lg">
                    {error}
                </div>
            ) : products.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-64">
                    <img src="/icons/search.svg" alt="Empty" className="w-16 h-16 mb-4 opacity-50" />
                    <p className="text-gray-500">No products found in the {categoryName} category.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
                    {products.map((product) => (
                        <Card
                            key={product._id || product.id}
                            id={product._id || product.id}
                            image={product.image}
                            name={product.name}
                            title={product.description}
                            originalPrice={product.originalPrice}
                            price={product.price}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default CategoryPage;
