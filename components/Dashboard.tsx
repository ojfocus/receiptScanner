import React, { useState, useMemo } from 'react';
import type { Receipt, AggregatedItem } from '../types';
import { SpendingChart } from './SpendingChart';
import { CategoryDetailModal } from './CategoryDetailModal';

interface CategorySummary {
    [key: string]: number;
}

const CategorySummaryList: React.FC<{ data: { name: string; value: number }[] }> = ({ data }) => {
    const total = data.reduce((acc, item) => acc + item.value, 0);

    return (
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-600">Category Totals</h3>
                <span className="text-2xl font-bold text-gray-800">£{total.toFixed(2)}</span>
            </div>
            <ul className="space-y-3">
                {[...data].sort((a,b) => b.value - a.value).map(({ name, value }) => (
                    <li key={name} className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">{name}</span>
                        <span className="font-medium text-gray-800">£{value.toFixed(2)}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};


export const Dashboard: React.FC<{ receipts: Receipt[] }> = ({ receipts }) => {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const aggregatedData = React.useMemo(() => {
        const categoryTotals: CategorySummary = {};
        receipts.forEach(receipt => {
            receipt.categories.forEach(category => {
                if (categoryTotals[category.categoryName]) {
                    categoryTotals[category.categoryName] += category.total;
                } else {
                    categoryTotals[category.categoryName] = category.total;
                }
            });
        });

        return Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));
    }, [receipts]);

    const totalSpending = React.useMemo(() => receipts.reduce((sum, r) => sum + r.total, 0), [receipts]);

    const aggregatedCategoryItems = useMemo((): AggregatedItem[] => {
        if (!selectedCategory) return [];
        const items: AggregatedItem[] = [];
        receipts.forEach(receipt => {
            const category = receipt.categories.find(c => c.categoryName === selectedCategory);
            if (category) {
                category.items.forEach(item => {
                    items.push({
                        name: item.name,
                        price: item.price,
                        receiptDate: receipt.date,
                        storeName: receipt.storeName,
                        receiptId: receipt.id,
                    });
                });
            }
        });
        return items.sort((a, b) => new Date(b.receiptDate).getTime() - new Date(a.receiptDate).getTime());
    }, [receipts, selectedCategory]);

    return (
        <div className="animate-fade-in">
            <div className="mb-8 p-6 bg-white rounded-xl shadow-lg border border-gray-200 text-center">
                <p className="text-lg text-gray-500 mb-1">Total Spending</p>
                <p className="text-5xl font-bold text-green-600">£{totalSpending.toFixed(2)}</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3">
                    <SpendingChart data={aggregatedData} onCategoryClick={setSelectedCategory} />
                </div>
                <div className="lg:col-span-2">
                    <CategorySummaryList data={aggregatedData} />
                </div>
            </div>
            <CategoryDetailModal 
                categoryName={selectedCategory}
                items={aggregatedCategoryItems}
                onClose={() => setSelectedCategory(null)}
            />
        </div>
    );
};
