import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getUserInfo, clearError } from '../store/authStore'
import { Link } from 'react-router-dom'
import { toast } from 'react-hot-toast'

function ProfilePage() {

    const { userInfo, error } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getUserInfo());
    }, [dispatch]);

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearError());
        }
    }, [error, dispatch]);

    if (!userInfo.name && !userInfo.email) {
        return (
            <div className="flex justify-center items-center min-h-[60vh] p-4 text-center">
                <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm w-full max-w-sm">
                    <p className="text-gray-600 text-lg mb-5 font-medium">User profile not found.</p>
                    <Link to="/login" className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl shadow hover:bg-blue-700 transition duration-200 font-semibold">
                        Login to Continue
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full min-h-screen bg-gray-50 flex flex-col py-10 px-4 sm:px-6 md:px-10">
            <div className="max-w-3xl mx-auto w-full flex flex-col gap-6">
                
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-5">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <Link to="/" className="hover:text-blue-600 hover:underline">Home</Link>
                            <span>/</span>
                            <span className="text-gray-900 font-medium">Profile</span>
                        </div>
                        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">Profile Settings</h1>
                    </div>
                </div>

                {/* Profile Detail Card */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 flex flex-col gap-6">
                    {/* User Profile Header */}
                    <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
                        <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold uppercase shadow-inner">
                            {userInfo?.name ? userInfo.name.charAt(0) : '?'}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">{userInfo?.name}</h2>
                            <p className="text-sm text-gray-500">Member Account</p>
                        </div>
                    </div>

                    {/* Details Info List */}
                    <div className="flex flex-col gap-1">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-4 border-b border-gray-100 last:border-b-0">
                            <span className="text-xs font-semibold text-gray-500 w-24 uppercase tracking-wider">Name</span>
                            <span className="text-gray-800 font-medium text-lg">{userInfo?.name}</span>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-4 border-b border-gray-100 last:border-b-0">
                            <span className="text-xs font-semibold text-gray-500 w-24 uppercase tracking-wider">Email</span>
                            <span className="text-gray-800 font-medium text-lg">{userInfo?.email}</span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-b border-gray-100 last:border-b-0">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                                <span className="text-xs font-semibold text-gray-500 w-24 uppercase tracking-wider">Address</span>
                                <span className="text-gray-800 font-medium text-base">Manage your delivery and billing addresses</span>
                            </div>
                            <Link to="/address" className="inline-flex items-center justify-center bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-xl transition duration-200 font-semibold text-sm whitespace-nowrap">
                                Manage Address
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default ProfilePage