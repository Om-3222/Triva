import React from 'react'
import { useNavigate } from 'react-router-dom'

function Card({
    id,
    image = "/adImages/1.png",
    name = "Classic Aviator Sunglasses",
    title = "Premium Collection",
    originalPrice = 1599,
    price = 799
}) {
    const navigate = useNavigate();

    const handleClick = () => {
        if (id) {
            navigate(`/product/${id}`);
        }
    };

    return (
        <div onClick={handleClick} className="flex flex-col cursor-pointer w-5/6 bg-white rounded-lg overflow-hidden relative border border-gray-200">
            {/* Image Section */}
            <div className="h-72 w-full overflow-hidden bg-gray-100 rounded-t-lg">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            {/* Details Section */}
            <div className="p-4 flex flex-col z-10 bg-white">
                <h3 className="font-semibold text-gray-900 text-md truncate">{name}</h3>
                <span className="text-xs font-medium text-gray-500 truncate mt-1">{title}</span>

                <div className="flex items-baseline gap-2 mt-3 tracking-tight">
                    <span className="font-normal text-xl text-black">
                        ₹{price.toLocaleString('en-IN')}
                    </span>
                    <span className="font-normal text-sm text-black line-through opacity-60">
                        ₹{originalPrice.toLocaleString('en-IN')}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Card
