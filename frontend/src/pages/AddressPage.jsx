import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import api from '../config/axiosConfig';
import { toast } from 'react-hot-toast';
import Loading from '../components/Loading';

function AddressPage() {
    const { userInfo, isAuthenticated } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const [addresses, setAddresses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editAddressId, setEditAddressId] = useState(null);

    // Form fields
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        state: '',
        pin: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch saved addresses
    const fetchAddresses = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/address');
            setAddresses(response.data.addresses || []);
        } catch (error) {
            console.error("Error fetching addresses:", error);
            const errorMsg = error.response?.data?.msg || error.response?.data?.message || "Failed to load addresses";
            toast.error(errorMsg);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchAddresses();
        } else {
            setIsLoading(false);
        }
    }, [isAuthenticated]);

    // Handle form input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Open form for adding new address
    const handleAddNewClick = () => {
        setFormData({
            name: '',
            address: '',
            city: '',
            state: '',
            pin: ''
        });
        setEditAddressId(null);
        setIsFormOpen(true);
    };

    // Open form for editing existing address
    const handleEditClick = (addr) => {
        setFormData({
            name: addr.name || '',
            address: addr.address || '',
            city: addr.city || '',
            state: addr.state || '',
            pin: addr.pin || ''
        });
        setEditAddressId(addr._id);
        setIsFormOpen(true);
    };

    // Close form
    const handleCancel = () => {
        setIsFormOpen(false);
        setEditAddressId(null);
    };

    // Submit form (Create / Update)
    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, address, city, state, pin } = formData;

        // Basic validation
        if (!name.trim() || !address.trim() || !city.trim() || !state.trim() || !pin.trim()) {
            toast.error("All fields are required");
            return;
        }

        setIsSubmitting(true);
        try {
            if (editAddressId) {
                // Update address
                const response = await api.put('/address', {
                    addressId: editAddressId,
                    name,
                    address,
                    city,
                    state,
                    pin
                });
                toast.success(response.data.msg || "Address updated successfully");
            } else {
                // Create address
                const response = await api.post('/address', {
                    name,
                    address,
                    city,
                    state,
                    pin
                });
                toast.success(response.data.msg || "Address added successfully");
            }
            setIsFormOpen(false);
            setEditAddressId(null);
            fetchAddresses();
        } catch (error) {
            console.error("Error saving address:", error);
            const errorMsg = error.response?.data?.msg || error.response?.data?.message || "Failed to save address";
            toast.error(errorMsg);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Delete address
    const handleDeleteClick = async (addressId) => {
        if (!window.confirm("Are you sure you want to delete this address?")) return;

        try {
            const response = await api.delete('/address', {
                data: { addressId }
            });
            toast.success(response.data.msg || "Address deleted successfully");
            fetchAddresses();
        } catch (error) {
            console.error("Error deleting address:", error);
            const errorMsg = error.response?.data?.msg || error.response?.data?.message || "Failed to delete address";
            toast.error(errorMsg);
        }
    };

    // Auth guard view
    if (!isAuthenticated) {
        return (
            <div className='flex justify-center items-center h-[60vh] p-4 text-center'>
                <div className='bg-white border border-slate-200 p-8 rounded-2xl shadow-sm w-full max-w-sm'>
                    <p className='text-slate-600 text-lg mb-5 font-medium'>Please login to manage your addresses.</p>
                    <Link to="/login" className='inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl shadow hover:bg-blue-700 transition duration-200 font-semibold'>
                        Login to Continue
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-gray-50 flex flex-col py-10 px-4 sm:px-6 md:px-10">
            <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">

                {/* Header Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-5">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <Link to="/profile" className="hover:text-blue-600 hover:underline">Profile</Link>
                            <span>/</span>
                            <span className="text-gray-900 font-medium">Addresses</span>
                        </div>
                        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">Saved Addresses</h1>
                    </div>
                    {!isFormOpen && (
                        <button
                            onClick={handleAddNewClick}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-5 rounded-xl shadow transition duration-200 cursor-pointer flex items-center gap-2"
                        >
                            Add New Address
                        </button>
                    )}
                </div>

                {/* Form Section */}
                {isFormOpen && (
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 animate-fadeIn">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">
                            {editAddressId ? "Edit Address" : "Add New Address"}
                        </h2>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="flex flex-col gap-1.5 md:col-span-2">
                                    <label htmlFor="name" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Full Name / Contact Person</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="e.g. John Doe"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5 md:col-span-2">
                                    <label htmlFor="address" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Street Address</label>
                                    <input
                                        type="text"
                                        id="address"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="Flat, House no., Building, Company, Apartment, Area, Colony"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="city" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Town/City</label>
                                    <input
                                        type="text"
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        placeholder="e.g. Mumbai"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="state" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">State</label>
                                    <input
                                        type="text"
                                        id="state"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        placeholder="e.g. Maharashtra"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="pin" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pincode / ZIP</label>
                                    <input
                                        type="text"
                                        id="pin"
                                        name="pin"
                                        value={formData.pin}
                                        onChange={handleChange}
                                        placeholder="6 digits pincode"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4 justify-end mt-4">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2.5 px-6 rounded-xl transition duration-200 cursor-pointer text-sm"
                                    disabled={isSubmitting}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-xl shadow transition duration-200 cursor-pointer text-sm"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Saving..." : "Save Address"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* List Section */}
                {isLoading ? (
                    <Loading />
                ) : addresses.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-600">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">No Saved Addresses</h3>
                        <p className="text-gray-500 mb-6 max-w-sm text-sm">Please add an address to make your checkout experience fast and hassle-free.</p>
                        <button
                            onClick={handleAddNewClick}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-5 rounded-xl shadow transition duration-200 cursor-pointer text-sm"
                        >
                            Add Your First Address
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {addresses.map((addr) => (
                            <div key={addr._id} className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition duration-200">
                                <div>
                                    <div className="flex justify-between items-start gap-4 mb-3">
                                        <h3 className="font-bold text-gray-900 text-lg line-clamp-1">{addr.name}</h3>
                                        <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-gray-200">Home/Office</span>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-1 leading-relaxed">{addr.address}</p>
                                    <p className="text-gray-600 text-sm leading-relaxed">{addr.city}, {addr.state} - <span className="font-semibold text-gray-800">{addr.pin}</span></p>
                                </div>

                                <div className="flex gap-4 mt-6 pt-4 border-t border-gray-100">
                                    <button
                                        onClick={() => handleEditClick(addr)}
                                        className="flex-1 text-center py-2 border border-gray-200 hover:border-blue-600 hover:text-blue-600 text-gray-600 rounded-xl font-semibold text-sm transition duration-150 cursor-pointer flex justify-center items-center gap-1.5"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.83 20.013a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                        </svg>
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteClick(addr._id)}
                                        className="flex-1 text-center py-2 border border-gray-200 hover:border-red-600 hover:text-red-600 text-gray-600 rounded-xl font-semibold text-sm transition duration-150 cursor-pointer flex justify-center items-center gap-1.5"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                        </svg>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AddressPage;