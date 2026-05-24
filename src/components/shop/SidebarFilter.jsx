import React from 'react';

const SidebarFilter = ({ selectedBrands = [], onBrandChange, selectedCategories = [], onCategoryChange }) => {

    const brands = ['MOZA', 'SIMAGIC', 'FANATEC', 'ASETEK', 'CUBE CONTROLS', '26SIMRACING'];
    const categories = ['Steering Wheel', 'Quick Release', 'Accessories']

    return (
        <div className="w-full md:w-64 shrink-0 bg-[#0a0a0a] p-6 rounded-xl border border-white/5 md:sticky top-24 h-fit">

            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Filters</h3>
                <button className="text-xs text-gray-500 hover:text-red-500 uppercase tracking-widest transition-colors">
                    Reset
                </button>
            </div>

            {/* Filter: Brands */}
            <div className="mb-8 border-b border-white/10 pb-8">
                <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase">Brands</h4>
                <div className="space-y-3">
                    {['MOZA', 'SIMAGIC', 'FANATEC', 'ASETEK', 'CUBE CONTROLS', '26SIMRACING'].map((brand) => (
                        <label key={brand} className="flex items-center space-x-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={selectedBrands.includes(brand)}
                                onChange={() => onBrandChange(brand)}
                                className="form-checkbox h-4 w-4 text-red-600 rounded border-gray-600 bg-[#111] focus:ring-red-600 focus:ring-offset-[#0a0a0a] cursor-pointer appearance-none checked:bg-red-600 checked:border-transparent relative flex items-center justify-center
    after:content-[''] after:absolute after:w-2 after:h-2 after:bg-white after:rounded-sm after:scale-0 checked:after:scale-100 transition-all"
                            />
                            <span className="text-gray-300 group-hover:text-white transition-colors text-sm font-medium">
                                {brand}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Filter: category */}
            <div className="mb-8 border-b border-white/10 pb-8">
                <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase">Categories</h4>
                <div className="space-y-3">
                    {categories.map((category) => (
                        <label key={category} className="flex items-center space-x-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={selectedCategories.includes(category)}
                                onChange={() => onCategoryChange(category)}
                                className="form-checkbox h-4 w-4 text-red-600 rounded border-gray-600 bg-[#111] focus:ring-red-600 focus:ring-offset-[#0a0a0a] cursor-pointer appearance-none checked:bg-red-600 checked:border-transparent relative flex items-center justify-center
                after:content-[''] after:absolute after:w-2 after:h-2 after:bg-white after:rounded-sm after:scale-0 checked:after:scale-100 transition-all"
                            />
                            <span className="text-gray-300 group-hover:text-white transition-colors text-sm font-medium">
                                {category}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Filter: Price Range */}
            <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase">Max Price</h4>
                <input
                    type="range"
                    min="0"
                    max="2000"
                    defaultValue="2000"
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-red-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                    <span>€0</span>
                    <span>€2000+</span>
                </div>
            </div>

        </div>
    );
};

export default SidebarFilter;