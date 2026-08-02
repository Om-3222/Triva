import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../store/productStore'
import Card from './Card'
import Loading from './Loading'

const CATEGORIES = [
    'electronics', 'fashion', 'furniture', 'mobiles', 'home',
    'appliances', 'beauty', 'sports', 'toys'
]

function ForYou() {
    const dispatch = useDispatch()
    const { products, isLoading } = useSelector(state => state.product)
    const [selectedCategory] = useState(() => CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)])

    useEffect(() => {
        // Fetch products for that category
        dispatch(fetchProducts('', selectedCategory))
    }, [dispatch, selectedCategory])

    // Format category title nicely
    const formatCategory = (cat) => cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : ''

    return (
        <div className="p-4 rounded-xl border border-gray-200 my-4 mx-4 bg-white">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
                For You <span className="text-sm font-normal text-gray-500 ml-2">(Based on {formatCategory(selectedCategory)})</span>
            </h2>

            {isLoading ? (
                <Loading />
            ) : products && products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
                    {products.map((product) => (
                        <Card
                            key={product._id}
                            id={product._id}
                            image={product.image}
                            name={product.name}
                            title={product.description}
                            originalPrice={product.originalPrice}
                            price={product.price}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex justify-center items-center h-48 text-gray-500">
                    No items found for {formatCategory(selectedCategory)} right now. Check back later!
                </div>
            )}
        </div>
    )
}

export default ForYou
