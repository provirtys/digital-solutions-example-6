import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col h-full">
      <div className="relative h-48 bg-slate-200 overflow-hidden group">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute top-2 right-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded">
          {product.category}
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-1">{product.description}</p>
        
        <div className="mb-4">
          <ul className="text-xs text-slate-500 space-y-1">
            {product.features.slice(0, 3).map((feature, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-lg font-bold text-slate-900">{product.priceRange}</span>
          <button className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded hover:bg-slate-800 transition-colors">
            Подробнее
          </button>
        </div>
      </div>
    </div>
  );
};
