import React from 'react';
import type { Receipt } from '../types';
import { CategorizedList } from './CategorizedList';
import { StoreLogo } from './StoreLogo';

interface ReceiptDetailModalProps {
  receipt: Receipt | null;
  onClose: () => void;
}

const formatDate = (dateString: string) => {
    const date = new Date(`${dateString}T12:00:00Z`);
    return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
    });
};


export const ReceiptDetailModal: React.FC<ReceiptDetailModalProps> = ({ receipt, onClose }) => {
  if (!receipt) return null;

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center animate-fade-in"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white p-6 border-b z-10">
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <StoreLogo storeName={receipt.storeName} className="w-12 h-12" />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{receipt.storeName}</h2>
                    <p className="text-sm text-gray-500">{formatDate(receipt.date)}</p>
                  </div>
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">&times;</button>
            </div>
        </div>
        <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-4">Scanned Image</h3>
                    <img src={receipt.image} alt="Scanned receipt" className="rounded-lg border shadow-sm w-full" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-4">Itemized List</h3>
                    <CategorizedList categories={receipt.categories} />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
