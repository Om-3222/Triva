import React from 'react';

const Loading = ({ message = "Loading..." }) => {
    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/60 backdrop-blur-md transition-opacity duration-300">
            <style>
                {`
                    @keyframes md-spin {
                        100% { transform: rotate(360deg); }
                    }
                    @keyframes md-dash {
                        0% { stroke-dasharray: 1, 200; stroke-dashoffset: 0; }
                        50% { stroke-dasharray: 89, 200; stroke-dashoffset: -35px; }
                        100% { stroke-dasharray: 89, 200; stroke-dashoffset: -124px; }
                    }
                `}
            </style>

            <svg
                className="w-16 h-16"
                viewBox="22 22 44 44"
                style={{ animation: 'md-spin 1.4s linear infinite' }}
            >
                <circle
                    cx="44"
                    cy="44"
                    r="20.2"
                    fill="none"
                    strokeWidth="3.6"
                    className="stroke-blue-600"
                    style={{
                        animation: 'md-dash 1.4s ease-in-out infinite',
                        strokeLinecap: 'round'
                    }}
                />
            </svg>

            {message && (
                <p className="mt-6 text-sm font-semibold tracking-widest text-gray-700 uppercase animate-pulse">
                    {message}
                </p>
            )}
        </div>
    );
};

export default Loading;
