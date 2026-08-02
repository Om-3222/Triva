import React from 'react'
import { useNavigate } from 'react-router-dom'

function Products({ title = "Best Value Deals on Fashion", category = "fashion", images = ["/adImages/1.png", "/adImages/2.png", "/adImages/3.png", "/adImages/4.png"], bgColor = "bg-slate-200" }) {
    const navigate = useNavigate();

    const handleClick = () => {
        if (category) {
            navigate(`/category/${category}`);
            window.scrollTo(0, 0);
        }
    };

    return (
        <div onClick={handleClick} className={`cursor-pointer h-88 flex flex-col p-4 relative border border-gray-200 my-4 rounded-xl ${bgColor}`}>
            <h2 className="text-xl font-bold mb-3">{title}</h2>
            <div className="flex-1 grid grid-cols-4 gap-2 min-h-0 overflow-hidden">
                {images.slice(0, 4).map((img, index) => (
                    <div key={index} className="w-full h-full bg-gray-100 rounded-xl flex items-center justify-center p-2 overflow-hidden">
                        <img
                            src={img}
                            alt={`${title} - ${index + 1}`}
                            className="max-w-full max-h-full object-contain mix-blend-multiply"
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Products 