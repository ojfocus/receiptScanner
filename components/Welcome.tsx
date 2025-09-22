import React from 'react';
import { ShoppingCartIcon } from './Icon';

export const Welcome: React.FC<{onAddReceipt: () => void}> = ({onAddReceipt}) => {
    return (
        <div className="mt-8 text-center p-8 bg-white rounded-xl shadow-lg border border-gray-200 animate-fade-in">
            <ShoppingCartIcon className="w-16 h-16 mx-auto text-green-500 mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Your Receipt Scanner</h2>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                You haven't scanned any receipts yet. Get started by adding your first one!
            </p>
            <button
                onClick={onAddReceipt}
                className="inline-block px-8 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
            >
                Scan First Receipt
            </button>
        </div>
    );
};
