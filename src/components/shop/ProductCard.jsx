import React, { useState } from 'react';
import { ShoppingCart, ChevronLeft, ChevronRight, Wrench } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product, onBuildClick, onCartClick }) => {
    const [currentImg, setCurrentImg] = useState(0);
    const { addToCart } = useCart();

    const nextImage = (e) => {
        e.preventDefault();
        setCurrentImg((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
    };

    const prevImage = (e) => {
        e.preventDefault();
        setCurrentImg((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
    };

    return (
        <div
            className="bg-[#111] border border-white/5 rounded-xl overflow-hidden hover:border-red-600/50 transition-colors duration-300 group flex flex-col"

            onMouseLeave={() => setCurrentImg(0)}
        >

            <div className="relative aspect-square bg-[#0a0a0a] overflow-hidden">

                {/*sale label */}
                {product.sale && (
                    <span className="absolute top-3 right-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded tracking-wider z-20">
                        SALE
                    </span>
                )}

                {/* product */}
                <img
                    src={product.images[currentImg] || product.images[0]}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-contain p-6 transition-transform duration-500 ease-in-out group-hover:scale-110 drop-shadow-2xl z-10"
                />

                {/* left arrow */}
                {product.images.length > 1 && (
                    <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 bg-black/60 hover:bg-red-600 text-white p-1.5 rounded-full backdrop-blur-sm transition-all duration-300 transform active:scale-90"
                    >
                        <ChevronLeft size={20} />
                    </button>
                )}

                {/* right arrow */}
                {product.images.length > 1 && (
                    <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 bg-black/60 hover:bg-red-600 text-white p-1.5 rounded-full backdrop-blur-sm transition-all duration-300 transform active:scale-90"
                    >
                        <ChevronRight size={20} />
                    </button>
                )}
            </div>

            {/* Detail area */}
            <div className="p-5 flex flex-col grow bg-linear-to-b from-[#111] to-[#0a0a0a]">
                <p className="text-gray-500 text-xs font-semibold tracking-widest uppercase mb-1">
                    {product.brand}
                </p>
                <h3 className="text-gray-100 font-bold text-lg leading-tight mb-3 grow line-clamp-2 group-hover:text-red-500 transition-colors">
                    {product.name}
                </h3>

                {product.variants && product.variants.length > 0 && (
                    <div className="mb-4">
                        <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1.5 font-bold">
                            Compatibility
                        </label>
                        <select className="w-full bg-black/50 border border-white/10 text-gray-300 text-xs rounded-lg focus:ring-red-600 focus:border-red-600 block p-2 outline-none cursor-pointer transition-colors hover:border-white/20">
                            {product.variants.map((variant) => (
                                <option key={variant.id} value={variant.id}>
                                    {variant.name}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* price and buy button */}
                <div className="flex items-end justify-between mt-auto pt-2">
                    <div>
                        {product.sale ? (
                            <div className="flex flex-col">
                                <span className="text-gray-500 line-through text-xs font-medium mb-0.5">
                                    €{(product.originalPrice || 0).toFixed(2)}
                                </span>
                                <span className="text-red-500 font-extrabold text-xl">
                                    €{(product.price || 0).toFixed(2)}
                                </span>
                            </div>
                        ) : (
                            <span className="text-white font-extrabold text-xl">
                                €{(product.price || 0).toFixed(2)}
                            </span>
                        )}
                    </div>

                    {product.brand.includes("26SIMRACING") ? (
                        <button
                            onClick={onBuildClick}
                            className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-lg transition-all duration-300 transform active:scale-95 flex items-center gap-2 px-4 font-bold text-sm"
                        >
                            <Wrench size={18} />
                            <span className="hidden sm:inline">BUILD</span>
                        </button>
                    ) : (
                        <button
                            onClick={() => addToCart(product)}
                            className="bg-white/5 hover:bg-red-600 border border-white/10 hover:border-red-600 text-white p-2.5 rounded-lg transition-all duration-300 transform active:scale-95"
                        >
                            <ShoppingCart size={20} />
                        </button>
                    )}
                </div>
            </div>

        </div>
    );
};

export default ProductCard;