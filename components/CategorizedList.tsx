import React from 'react';
import type { Category, GroceryItem } from '../types';

interface CategorizedListProps {
  categories: Category[];
}

const CategoryItem: React.FC<{ category: Category }> = ({ category }) => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden mb-6">
      <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-700">{category.categoryName}</h3>
        <span className="text-lg font-bold text-green-600">£{category.total.toFixed(2)}</span>
      </div>
      <ul className="divide-y divide-gray-100">
        {category.items.map((item: GroceryItem, index: number) => (
          <li key={index} className="px-4 py-3 flex justify-between items-center text-sm">
            <span className="text-gray-600">{item.name}</span>
            <span className="text-gray-800 font-medium">£{item.price.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const CategorizedList: React.FC<CategorizedListProps> = ({ categories }) => {
  return (
    <div>
        {categories.map((category, index) => (
            <CategoryItem key={index} category={category} />
        ))}
    </div>
  );
};
