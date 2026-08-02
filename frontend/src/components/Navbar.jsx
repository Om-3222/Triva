import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logoutUser } from '../store/authStore'
import Logo from './Logo'
import { toast } from 'react-hot-toast'

function Navbar() {
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const { isAuthenticated } = useSelector((state) => state.auth || {})
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logoutUser())
        setIsProfileMenuOpen(false)
        toast.success("Successfully logged out!")
    }

    const executeSearch = () => {
        if (searchTerm.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`)
        }
    }

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            executeSearch()
        }
    }

    const menuItems = [
        { name: 'Customer Care', icon: '/icons/customerCare.svg' }
    ]

    return (
        <div className='bg-white flex justify-between items-center w-full px-6 pt-1 pb-2'>
            <label className='flex flex-1 items-center gap-2 mx-8 border-2 border-[#0078FF] transition-all duration-200 rounded-lg w-3/4 cursor-text'>
                <img onClick={executeSearch} className='w-6 m-2 cursor-pointer' src="/icons/search.svg" alt="Search" />
                <input
                    className='border-none outline-none w-full mr-2 bg-transparent'
                    type="text"
                    placeholder='Search for products, Categories...'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={handleSearch}
                />
            </label>
            <div className='flex space-around items-center gap-4'>
                {isAuthenticated ? (
                    <div
                        className='relative flex items-center py-2'
                        onMouseEnter={() => setIsProfileMenuOpen(true)}
                        onMouseLeave={() => setIsProfileMenuOpen(false)}
                    >
                        <div className='flex items-center gap-2 mx-2 cursor-pointer group'>
                            <img className='w-6' src="/icons/profile.svg" alt="Profile" />
                            <span className={`text-sm transition-all duration-150 ease-in-out inline-block w-12 text-center ${isProfileMenuOpen ? 'font-bold' : 'font-thin'}`}>Profile</span>
                            <img
                                className='w-4'
                                src={isProfileMenuOpen ? "/icons/upArrow.svg" : "/icons/downArrow.svg"}
                                alt="Toggle"
                            />
                        </div>
                        {isProfileMenuOpen && (
                            <div className="absolute top-10 right-0 w-52 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                                <ul className="flex flex-col py-2">
                                    {menuItems.map((item) => (
                                        <li
                                            key={item.name}
                                            className="px-4 py-3 cursor-pointer text-sm font-thin hover:font-bold hover:bg-gray-50 transition-all duration-150 flex items-center gap-3 border-b border-gray-100"
                                        >
                                            <img className="w-5" src={item.icon} alt={item.name} />
                                            <span>{item.name}</span>
                                        </li>
                                    ))}
                                    <Link to="/profile">
                                        <li
                                            className="px-4 py-3 cursor-pointer text-sm font-thin hover:font-bold hover:bg-gray-50 transition-all duration-150 flex items-center gap-3 border-b border-gray-100"
                                        >
                                            <img className="w-5" src="/icons/profile.svg" alt="Profile" />
                                            <span>Profile</span>
                                        </li>
                                    </Link>
                                    <li
                                        onClick={handleLogout}
                                        className="px-4 py-3 cursor-pointer text-sm font-thin hover:font-bold hover:bg-gray-50 transition-all duration-150 flex items-center gap-3"
                                    >
                                        <img className="w-5" src="/icons/logout.svg" alt="Logout" />
                                        <span>Logout</span>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                ) : (
                    <Link to="/login" className='relative flex items-center py-2'>
                        <div className='flex items-center gap-2 mx-2 cursor-pointer group'>
                            <img className='w-6' src="/icons/profile.svg" alt="Login" />
                            <span className={`text-sm font-thin group-hover:font-bold transition-all duration-150 ease-in-out inline-block w-12 text-center`}>Login</span>
                        </div>
                    </Link>
                )}
                <Link to="/cart" className='flex items-center gap-2 mx-2 group cursor-pointer'>
                    <img className='w-6' src="/icons/cart.svg" alt="Cart" />
                    <span className='text-sm font-thin group-hover:font-bold transition-all duration-150 ease-in-out inline-block w-8 text-center'>Cart</span>
                </Link>
            </div>
        </div>
    )
}

export default Navbar