import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../config/axiosConfig'

const CATEGORIES = [
    'electronics', 'fashion', 'furniture', 'mobiles', 'home',
    'appliances', 'beauty', 'sports', 'toys'
]

const defaultAds = [
    { image: "/adImages/1.png", id: null },
    { image: "/adImages/2.png", id: null },
    { image: "/adImages/3.png", id: null },
    { image: "/adImages/4.png", id: null },
    { image: "/adImages/5.png", id: null },
    { image: "/adImages/6.png", id: null },
    { image: "/adImages/7.png", id: null },
    { image: "/adImages/8.png", id: null }
];

function Ads() {
    const navigate = useNavigate();
    const [originalAds, setOriginalAds] = useState(defaultAds);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);

    useEffect(() => {
        const fetchRandomCategoryImages = async () => {
            try {
                const randomCat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
                const response = await api.get(`/products?category=${randomCat}`);
                if (response.data && response.data.length > 0) {
                    const products = response.data.filter(p => p.image);
                    const productAds = products.map(p => ({ image: p.image, id: p._id }));
                    if (productAds.length > 0) {
                        const adsToShow = [...productAds];
                        let i = 0;
                        while (adsToShow.length < 4) {
                            adsToShow.push(defaultAds[i % defaultAds.length]);
                            i++;
                        }
                        setOriginalAds(adsToShow);
                        setCurrentIndex(0);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch categorized ads", err);
            }
        };

        fetchRandomCategoryImages();
    }, []);

    // Duplicate ads exactly once to allow a seamless infinite scroll loop
    const ads = [...originalAds, ...originalAds];

    useEffect(() => {
        // Halt automatic scrolling briefly when we are at the ghost clone wrap-around
        if (currentIndex === originalAds.length) return;

        const interval = setInterval(() => {
            setIsTransitioning(true);
            setCurrentIndex((prevIndex) => prevIndex + 1);
        }, 2000);

        return () => clearInterval(interval);
    }, [currentIndex, originalAds.length]);

    // Handle seamless infinite loop jump-back
    useEffect(() => {
        if (currentIndex === originalAds.length) {
            // Wait for the final smooth push to finish (matches CSS duration of 700ms)
            const timeout = setTimeout(() => {
                setIsTransitioning(false); // Turn off animation transitions
                setCurrentIndex(0); // Secretly jump back to the identical real index 0
            }, 700);
            return () => clearTimeout(timeout);
        }

        // As soon as we've secretly jumped back to 0 without animation, enable transitions again!
        if (currentIndex === 0 && !isTransitioning) {
            const safetynet = setTimeout(() => setIsTransitioning(true), 50);
            return () => clearTimeout(safetynet);
        }
    }, [currentIndex, isTransitioning, originalAds.length]);

    // Map the dots to only the original ad amounts
    const activeDotIndex = currentIndex % originalAds.length;

    const handleDotClick = (index) => {
        setIsTransitioning(true);
        setCurrentIndex(index);
    };

    const handleAdClick = (ad) => {
        if (ad.id) {
            navigate(`/product/${ad.id}`);
        }
    };

    return (
        <div className="w-full overflow-hidden h-56 bg-white relative py-2">
            <div className="absolute top-4 left-4 text-gray-500 text-sm font-semibold z-10 bg-white px-2 pb-0.5 rounded-lg border border-gray-200 shadow-sm">
                Sponsored
            </div>
            <div
                className={`flex h-full ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
                style={{ transform: `translateX(-${currentIndex * 33.33}%)` }}
            >
                {ads.map((ad, index) => (
                    <div
                        key={index}
                        className="w-1/3 h-full flex-shrink-0 px-2 group"
                        onClick={() => handleAdClick(ad)}
                    >
                        <div className="w-full h-full relative overflow-hidden rounded-xl shadow-md cursor-pointer bg-gray-100">
                            <img
                                src={ad.image || ad}
                                alt={`Promotional Ad ${index + 1}`}
                                className="w-full h-full object-contain transition-transform duration-500 m-auto"
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Dots */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {originalAds.map((_, index) => (
                    <div
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`transition-all duration-300 cursor-pointer rounded-full bg-gray-400 ${activeDotIndex === index ? 'w-6 h-2' : 'w-2 h-2 opacity-40 hover:opacity-80'
                            }`}
                    />
                ))}
            </div>
        </div>
    )
}

export default Ads