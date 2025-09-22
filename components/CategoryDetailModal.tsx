import React from 'react';
import type { AggregatedItem } from '../types';
import { StoreLogo } from './StoreLogo';
import { formatDisplayDate } from '../utils/date';

interface CategoryDetailModalProps {
  categoryName: string | null;
  items: AggregatedItem[];
  onClose: () => void;
}

export const CategoryDetailModal: React.FC<CategoryDetailModalProps> = ({ categoryName, items, onClose }) => {
  if (!categoryName) return null;

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center animate-fade-in"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-gray-50 rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white p-5 border-b z-10 rounded-t-xl">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">{categoryName}</h2>
                    <p className="text-sm text-gray-500">
                        {items.length} items totaling <span className="font-bold text-green-600">£{total.toFixed(2)}</span>
                    </p>
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">&times;</button>
            </div>
        </div>
        <div className="p-2 sm:p-4 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-inner border border-gray-200">
                <ul className="divide-y divide-gray-200">
                    {items.length > 0 ? items.map((item, index) => (
                        <li key={`${item.receiptId}-${index}`} className="p-3 flex items-center justify-between gap-4">
                           <div className="flex items-center gap-3 flex-grow">
                                <StoreLogo storeName={item.storeName} className="w-8 h-8 flex-shrink-0" />
                                <div className="flex-grow">
                                    <p className="font-medium text-gray-700">{item.name}</p>
                                    <p className="text-xs text-gray-500">{item.storeName} &middot; {formatDisplayDate(item.receiptDate)}</p>
                                </div>
                           </div>
                           <span className="font-semibold text-gray-800 text-right">£{item.price.toFixed(2)}</span>
                        </li>
                    )) : (
                        <li className="p-6 text-center text-gray-500">No items found.</li>
                    )}
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};
