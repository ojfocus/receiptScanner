export interface GroceryItem {
  name: string;
  price: number;
}

export interface Category {
  categoryName: string;
  items: GroceryItem[];
  total: number;
}

export interface Receipt {
  id: string;
  image: string;
  storeName: string;
  transactionId: string;
  date: string; // YYYY-MM-DD format
  total: number;
  categories: Category[];
}

export interface AggregatedItem {
    name: string;
    price: number;
    receiptDate: string;
    storeName: string;
    receiptId: string;
}
