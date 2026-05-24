import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import PaymentModal from '../shop/PaymentModal';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const [isNavbarCartOpen, setIsNavbarCartOpen] = useState(false);
    const { totalItems } = useCart();

    return (
        <> 
            <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">

                        {/* left side */}
                        <div className="flex items-center gap-4">
                            <button className="md:hidden text-gray-300 hover:text-white">
                                <Menu size={24} />
                            </button>

                            <Link to="/" className="flex items-center gap-2">
                                <img
                                    src="/26SimRacing.png"
                                    alt="26SimRacing Logo"
                                    className="h-8 md:h-10 w-auto object-contain"
                                />
                            </Link>
                        </div>

                        {/* middle section */}
                        <div className="hidden md:flex space-x-8">
                            <Link to="/shop" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200">
                                Shop Wheels
                            </Link>
                            <Link to="/builder" className="text-sm font-medium text-transparent bg-clip-text bg-linear-to-r from-red-500 to-orange-500 hover:from-red-400 hover:to-orange-400 transition-colors duration-200">
                                Custom Builder
                            </Link>
                        </div>

                        {/* right section and icon */}
                        <div className="flex items-center gap-4">
                           <button
                            onClick={() => setIsNavbarCartOpen(true)}
                            className="text-gray-400 hover:text-white transition-colors relative p-2"
                        >
                            <ShoppingCart size={22} />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </button>
                        </div>

                    </div>
                </div>
            </nav>

            <PaymentModal 
                isOpen={isNavbarCartOpen} 
                onClose={() => setIsNavbarCartOpen(false)} 
            />
        </>
    );
};

export default Navbar;