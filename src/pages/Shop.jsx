import React, { useState } from 'react';
import SidebarFilter from '../components/shop/SidebarFilter';
import ProductGrid from '../components/shop/ProductGrid';
import PaymentModal from '../components/shop/PaymentModal';
import { products } from '../data/mockProducts';

const Shop = () => {
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );
  };
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  }

  const filteredProducts = products.filter((product) => {
    const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand.toUpperCase());

    const matchCategory = selectedCategories.length === 0 || (product.category && selectedCategories.includes(product.category));

    return matchBrand && matchCategory;
  });

  return (
    <div className="min-h-screen bg-[#050505] pt-8 md:pt-12 pb-24">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row gap-8 items-start mt-8">

          <div className="w-full md:w-64 shrink-0">
            <SidebarFilter
              selectedBrands={selectedBrands}
              onBrandChange={handleBrandChange}
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
            />
          </div>

          <div className="flex-1 w-full bg-[#0a0a0a] rounded-xl border border-white/5 p-4 md:p-8">
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} onCartClick={() => setIsPaymentOpen(true)} />
            ) : (
              <div className="text-center py-20">
                <h3 className="text-xl font-bold text-gray-400">No equipment found.</h3>
                <p className="text-gray-600 mt-2">Try adjusting your filters.</p>
              </div>
            )}
          </div>

        </div>

      </div>

      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
      />
    </div>
  );
};

export default Shop;