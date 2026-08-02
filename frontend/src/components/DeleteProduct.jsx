import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct } from '../store/productStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const DeleteProduct = ({ productId, productName }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading } = useSelector(state => state.product);

    const handleDelete = async () => {
        const result = await dispatch(deleteProduct(productId));
        if (result.success) {
            toast.success('Product deleted successfully');
            setIsOpen(false);
            navigate('/');
        } else {
            toast.error(result.error || 'Failed to delete product');
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="px-2 bg-red-50 text-red-600 rounded-lg border border-red-200 hover:bg-red-100 transition font-medium cursor-pointer"
            >
                Delete Product
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Product</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete <span className="font-semibold">{productName}</span>? This action cannot be undone.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setIsOpen(false)}
                                disabled={isLoading}
                                className="px-2 py-1 bg-gray-50 text-gray-600 rounded-lg border border-gray-200 hover:bg-gray-100 transition font-medium cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={isLoading}
                                className="px-2 py-1 bg-red-50 text-red-600 rounded-lg border border-red-200 hover:bg-red-100 transition font-medium cursor-pointer"
                            >
                                {isLoading ? 'Deleting...' : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default DeleteProduct;
