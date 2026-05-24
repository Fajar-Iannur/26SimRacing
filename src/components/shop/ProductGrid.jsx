import React from 'react';
import ProductCard from './ProductCard';
import { products as defaultProducts } from '../../data/mockProducts';

const ProductGrid = ({ isHomePage = false, products = defaultProducts, onCartClick }) => {
  return (
    <div className={`w-full ${isHomePage ? 'py-16 md:py-24' : ''}`}>
      <div className={isHomePage ? 'max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8' : ''}>
        {isHomePage && (
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase mb-2">
                Featured Arsenal
              </h2>
              <p className="text-gray-400">Equip your rig with the most precise hardware available.</p>
            </div>
            <button className="text-sm font-bold text-red-500 hover:text-white uppercase tracking-wider transition-colors border-b-2 border-red-500/0 hover:border-red-500 pb-1">
              View All Equipment &rarr;
            </button>
          </div>
        )}

        {/* CSS Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${isHomePage ? 'md:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3'} gap-6`}>

          {/* mapping */}
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onCartClick={onCartClick}
            />
          ))}

        </div>

      </div>
    </div>
  );
};

export default ProductGrid;