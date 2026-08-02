import React from 'react'

function Logo() {
    return (
        <div className="bg-white flex items-center justify-between w-full px-6 pt-2 pb-1 group">
            <img src="/icons/logo.svg" alt="Triva Logo" className="h-10 shrink-0 cursor-pointer" />
            <div className="flex flex-col cursor-pointer">
                <span className="text-xs text-gray-500 font-thin transition-colors hover:text-gray-700">Location not set</span>
                <span className="text-sm font-bold text-[#333333] transition-colors hover:text-[#0078FF]">Add delivery location</span>
            </div>
        </div>
    )
}

export default Logo
