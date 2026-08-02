import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productStore';
import Card from '../components/Card';
import Filters from '../components/Filters';

function SearchPage() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const dispatch = useDispatch();
    const { products, isLoading, error } = useSelector((state) => state.product);
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';
    const sort = searchParams.get('sort') || '';

    useEffect(() => {
        if (query) {
            dispatch(fetchProducts(query, '', minPrice, maxPrice, sort));
        }
    }, [dispatch, query, minPrice, maxPrice, sort]);

    return (

        <div className="w-full flex min-h-screen px-2 bg-white rounded-lg my-4 gap-2">
            <div className='w-1/5 flex flex-col p-6 bg-white shadow-sm rounded-lg border border-gray-100'>
                <Filters />
            </div>
            <div className="w-4/5 flex flex-col p-6 bg-white shadow-sm rounded-lg border border-gray-100">
                <h2 className="text-lg font-semibold justify-items-center text-gray-800 mb-6">
                    Search Results for <span className="text-blue-600">"{query}"</span>
                </h2>

                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <p className="text-gray-500 animate-pulse">Searching for "{query}"...</p>
                    </div>
                ) : error ? (
                    <div className="p-4 bg-red-50 text-red-600 rounded-lg">
                        {error}
                    </div>
                ) : products.length === 0 ? (
                    <div className="flex flex-col justify-center items-center h-64">
                        <img src="/icons/search.svg" alt="Empty" className="w-16 h-16 mb-4 opacity-50" />
                        <p className="text-gray-500">We couldn't find anything matching "{query}". Try another search term!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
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
        </div>
    );
}

export default SearchPage;
