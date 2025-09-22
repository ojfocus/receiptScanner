import React from 'react';
import { StoreLogo } from './StoreLogo';

interface StoreFilterProps {
  stores: string[];
  selectedStore: string;
  onStoreChange: (store: string) => void;
}

export const StoreFilter: React.FC<StoreFilterProps> = ({ stores, selectedStore, onStoreChange }) => {
  return (
    <div className="flex justify-center items-center bg-white p-1 rounded-lg shadow-sm overflow-x-auto">
      {stores.map((store) => (
        <button
          key={store}
          onClick={() => onStoreChange(store)}
          className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none flex items-center gap-2 flex-shrink-0 ${
            selectedStore === store
              ? 'bg-blue-600 text-white shadow'
              : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          {store !== 'all' && <StoreLogo storeName={store} className="w-5 h-5" />}
          {store === 'all' ? 'All Stores' : store}
        </button>
      ))}
    </div>
  );
};
