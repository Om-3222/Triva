import React, { useEffect, useState } from 'react'
import Ads from '../components/Ads'
import ForYou from '../components/ForYou'
import Products from '../components/Products'
import api from '../config/axiosConfig'
import Loading from '../components/Loading'

const CATEGORIES = [
    'electronics', 'fashion', 'furniture', 'mobiles', 'home',
    'appliances', 'beauty', 'sports', 'toys'
]

const COLORS = [
    "bg-indigo-200",
    "bg-orange-200",
    "bg-purple-200",
    "bg-yellow-200",
    "bg-rose-200",
    "bg-green-200",
    "bg-blue-200"
]

function ForYouPage() {
    const [categorySections, setCategorySections] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchRandomCategories = async () => {
            setIsLoading(true);
            try {
                // Pick 3 random unique categories
                const shuffledCategories = [...CATEGORIES].sort(() => 0.5 - Math.random());
                const selectedCats = shuffledCategories.slice(0, 3);

                // Fetch products for each category
                const promises = selectedCats.map(cat => api.get(`/products?category=${cat}`));
                const responses = await Promise.all(promises);

                const sections = responses.map((res, index) => {
                    const products = res.data || [];
                    const images = products.map(p => p.image).filter(Boolean);

                    return {
                        categoryName: selectedCats[index],
                        title: selectedCats[index].charAt(0).toUpperCase() + selectedCats[index].slice(1),
                        images: images,
                        color: COLORS[index % COLORS.length]
                    }
                });

                // Pad with default adImages if a category has less than 4 products
                const paddedSections = sections.map(section => {
                    const finalImages = [...section.images];
                    while (finalImages.length < 4) {
                        finalImages.push(`/adImages/${(finalImages.length % 4) + 1}.png`);
                    }
                    return {
                        ...section,
                        images: finalImages
                    };
                });

                setCategorySections(paddedSections);
            } catch (err) {
                console.error("Failed to fetch categorized products", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRandomCategories();
    }, []);

    return (
        <div className='flex flex-col w-full p-4 h-full'>
            <Ads />

            {isLoading ? (
                <Loading />
            ) : (
                categorySections.map((item, index) => (
                    <Products
                        key={index}
                        category={item.categoryName}
                        bgColor={item.color}
                        title={`Best of ${item.title}`}
                        images={item.images}
                    />
                ))
            )}

            <ForYou />
        </div>
    )
}

export default ForYouPage