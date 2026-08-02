import React from 'react'
import { Link } from 'react-router-dom'

function Categories() {

    const categories = [
        {
            id: 1,
            name: "For You",
            image: "/icons/forYou.svg"
        },
        {
            id: 2,
            name: "Electronics",
            image: "/icons/electronics.svg"
        },
        {
            id: 3,
            name: "Fashion",
            image: "/icons/fashion.svg"
        },
        {
            id: 4,
            name: "Furniture",
            image: "/icons/furniture.svg"
        },
        {
            id: 5,
            name: "Mobiles",
            image: "/icons/mobiles.svg"
        },
        {
            id: 6,
            name: "Home",
            image: "/icons/home.svg"
        },
        {
            id: 7,
            name: "Appliances",
            image: "/icons/appliances.svg"
        },
        {
            id: 8,
            name: "Beauty",
            image: "/icons/beauty.svg"
        },
        {
            id: 9,
            name: "Sports",
            image: "/icons/sports.svg"
        },
        {
            id: 10,
            name: "Toys",
            image: "/icons/toys.svg"
        }
    ]

    return (
        <div className='flex justify-evenly items-center whitespace-nowrap gap-4 overflow-x-auto border-t border-b border-gray-200 py-1'>
            {categories.map((category) => (
                <Link to={category.name === "For You" ? "/" : `/category/${category.name.toLowerCase()}`} key={category.id} className="flex flex-col items-center justify-center font-thin hover:font-bold transition-all duration-150 ease-in-out cursor-pointer">
                    <img src={category.image} alt={category.name} className="w-8 h-8 object-contain" />
                    <p className="text-sm mt-1 w-16 text-center">{category.name}</p>
                </Link>
            ))}
        </div>
    )
}

export default Categories