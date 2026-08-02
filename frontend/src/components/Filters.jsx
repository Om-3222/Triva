import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

function Filters() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';

    const urlMinPrice = searchParams.get('minPrice') || '';
    const urlMaxPrice = searchParams.get('maxPrice') || '';
    const urlSort = searchParams.get('sort') || 'highToLow';

    const [minPrice, setMinPrice] = useState(urlMinPrice);
    const [maxPrice, setMaxPrice] = useState(urlMaxPrice);
    const [sort, setSort] = useState(urlSort);


    // Derived state to keep UI in sync if the URL changes externally
    const [prevUrlMin, setPrevUrlMin] = useState(urlMinPrice);
    const [prevUrlMax, setPrevUrlMax] = useState(urlMaxPrice);

    if (urlMinPrice !== prevUrlMin) {
        setMinPrice(urlMinPrice);
        setPrevUrlMin(urlMinPrice);
    }

    if (urlMaxPrice !== prevUrlMax) {
        setMaxPrice(urlMaxPrice);
        setPrevUrlMax(urlMaxPrice);
    }

    const [prevUrlSort, setPrevUrlSort] = useState(urlSort);
    if (urlSort !== prevUrlSort) {
        setSort(urlSort);
        setPrevUrlSort(urlSort);
    }

    const navigate = useNavigate();

    const handleApply = () => {
        let url = `/search?q=${query}`;
        if (minPrice !== '') url += `&minPrice=${minPrice}`;
        if (maxPrice !== '') url += `&maxPrice=${maxPrice}`;
        if (sort !== '') url += `&sort=${sort}`;
        navigate(url);
    };

    const handleClear = () => {
        setMinPrice('');
        setMaxPrice('');
        setSort('highToLow');
        navigate(`/search?q=${query}`);
    }

    return (
        <div className="w-full">
            <button
                onClick={handleApply}
                className="w-full border-2 mb-5 border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 font-semibold py-2 rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
                Apply Filter
            </button>
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">Filters</h2>
                <button
                    onClick={handleClear}
                    className="text-sm font-medium text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                >
                    Clear All
                </button>
            </div>

            <div className="mb-6">
                <h3 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">Price Range</h3>

                <div className="flex items-center gap-3 mb-5">
                    <div className="relative w-full">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₹</span>
                        <input
                            type="number"
                            min="0"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className="w-full pl-7 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm text-gray-800 font-medium placeholder-gray-400"
                        />
                    </div>
                    <span className="text-gray-300 font-medium">-</span>
                    <div className="relative w-full">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₹</span>
                        <input
                            type="number"
                            min="0"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="w-full pl-7 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm text-gray-800 font-medium placeholder-gray-400"
                        />
                    </div>
                </div>
            </div>
            <div className="mb-6">

                <fieldset>
                    <h3 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">Sort By Price: </h3>
                    <div className="flex flex-col gap-3 mb-5">
                        <div className="flex items-center gap-3">
                            <input type="radio" id="lowToHigh" name="sort" value="lowToHigh" onChange={(e) => setSort(e.target.value)} checked={sort === 'lowToHigh'} />
                            <label for="lowToHigh" className='text-gray-500 font-medium text-sm cursor-pointer'>Low to High</label>
                        </div>
                        <div className="flex items-center gap-3">
                            <input type="radio" id="highToLow" name="sort" value="highToLow" onChange={(e) => setSort(e.target.value)} checked={sort === 'highToLow'} />
                            <label for="highToLow" className='text-gray-500 font-medium text-sm cursor-pointer'>High to Low</label>
                        </div>
                    </div>
                </fieldset>
            </div>
        </div>
    );
}

export default Filters;
