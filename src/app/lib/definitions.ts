export type Sale = {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
};

export type Purchase = {
  id: string;
  supplierName: string;
  date: string;
  total: number;
  status: 'Received' | 'Ordered' | 'Pending';
};

export type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  reorderPoint: number;
};
