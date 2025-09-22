import type { Receipt } from '../types';

const RECEIPTS_STORAGE_KEY = 'grocery-receipts';

export const loadReceipts = (): Receipt[] => {
    try {
        const storedReceipts = localStorage.getItem(RECEIPTS_STORAGE_KEY);
        if (storedReceipts) {
            return JSON.parse(storedReceipts);
        }
    } catch (error) {
        console.error("Failed to load receipts from local storage:", error);
    }
    return [];
};

export const saveReceipts = (receipts: Receipt[]): void => {
    try {
        localStorage.setItem(RECEIPTS_STORAGE_KEY, JSON.stringify(receipts));
    } catch (error) {
        console.error("Failed to save receipts to local storage:", error);
    }
};
