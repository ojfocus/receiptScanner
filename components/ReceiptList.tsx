import React from 'react';
import type { Receipt } from '../types';
import { StoreLogo } from './StoreLogo';

interface ReceiptListProps {
    receipts: Receipt[];
    onSelectReceipt: (receipt: Receipt) => void;
}

const formatDate = (dateString: string) => {
    // Adding a time to handle potential timezone issues with parsing YYYY-MM-DD
    const date = new Date(`${dateString}T12:00:00Z`);
    return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
    });
};

export const ReceiptList: React.FC<ReceiptListProps> = ({ receipts, onSelectReceipt }) => {
    return (
        <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Receipt History</h2>
            <div className="bg-white rounded-lg shadow-md border border-gray-200">
                <ul className="divide-y divide-gray-200">
                    {receipts.length === 0 ? (
                        <li className="p-6 text-center text-gray-500">No receipts in this period.</li>
                    ) : (
                        [...receipts].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(receipt => (
                            <li key={receipt.id} onClick={() => onSelectReceipt(receipt)} className="p-4 flex items-center hover:bg-gray-50 cursor-pointer transition-colors">
                                <StoreLogo storeName={receipt.storeName} className="w-10 h-10 mr-4 flex-shrink-0" />
                                <div className="flex-grow">
                                    <p className="font-semibold text-gray-800">{receipt.storeName}</p>
                                    <p className="text-sm text-gray-500">{formatDate(receipt.date)}</p>
                                </div>
                                <span className="font-bold text-lg text-green-600 ml-4">£{receipt.total.toFixed(2)}</span>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    );
};
