import React from 'react';
import { useNavigate } from 'react-router-dom';

const UpdateProduct = ({ product }) => {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(`/edit-product/${product._id}`)}
            className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg border border-blue-200 hover:bg-blue-100 transition font-medium cursor-pointer"
        >
            Edit Product
        </button>
    );
};

export default UpdateProduct;
