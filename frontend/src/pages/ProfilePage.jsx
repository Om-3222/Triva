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
            <div className='flex justify-center items-center h-[60vh] p-4 text-center'>
                <div className='bg-slate-50 border border-slate-200 p-8 rounded-lg shadow-sm w-full max-w-sm'>
                    <p className='text-slate-600 text-lg mb-5 font-medium'>User profile not found.</p>
                    <Link to="/login" className='inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl shadow hover:bg-blue-700 transition duration-200 font-semibold'>
                        Login to Continue
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className='flex justify-center p-4 sm:p-8 mt-4'>
            <div className='flex flex-col gap-4 w-full max-w-2xl bg-slate-100 p-6 sm:p-8 rounded-xl shadow-md border border-slate-200'>
                <div className='border-b border-gray-300 pb-4'>
                    <h1 className='text-2xl sm:text-3xl font-semibold text-slate-800'>Profile Settings</h1>
                </div>
                <div className='flex flex-col gap-3 mt-2'>
                    <div className='flex items-center gap-4 bg-white p-4 rounded-md shadow-sm border border-slate-200'>
                        <span className='text-xs font-bold text-slate-500 w-16 uppercase tracking-wider'>Name</span>
                        <span className='text-slate-800 font-medium text-lg'>{userInfo?.name}</span>
                    </div>
                    <div className='flex items-center gap-4 bg-white p-4 rounded-md shadow-sm border border-slate-200'>
                        <span className='text-xs font-bold text-slate-500 w-16 uppercase tracking-wider'>Email</span>
                        <span className='text-slate-800 font-medium text-lg'>{userInfo?.email}</span>
                    </div>
                    <div className='flex items-center gap-4 bg-white p-4 rounded-md shadow-sm border border-slate-200'>
                        <span className='text-xs font-bold text-slate-500 w-16 uppercase tracking-wider'>Address</span>
                        <Link to="/address" className='inline-block bg-white text-blue-600 hover:underline hover:text-slate-600 transition font-semibold'>
                            Manage Address
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfilePage