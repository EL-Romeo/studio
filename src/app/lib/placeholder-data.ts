import type { Sale, Purchase, InventoryItem } from './definitions';

export const sales: Sale[] = [
  {
    id: 'INV-001',
    customerName: 'John Doe',
    date: '2024-05-01',
    total: 150.75,
    status: 'Paid',
    items: [
      { productId: 'PROD-01', productName: 'Widget A', quantity: 2, price: 50.0 },
      { productId: 'PROD-02', productName: 'Widget B', quantity: 1, price: 50.75 },
    ],
  },
  {
    id: 'INV-002',
    customerName: 'Jane Smith',
    date: '2024-05-03',
    total: 200.0,
    status: 'Paid',
    items: [{ productId: 'PROD-01', productName: 'Widget A', quantity: 4, price: 50.0 }],
  },
  {
    id: 'INV-003',
    customerName: 'Peter Jones',
    date: '2024-05-04',
    total: 75.5,
    status: 'Pending',
    items: [{ productId: 'PROD-03', productName: 'Gadget C', quantity: 1, price: 75.5 }],
  },
  {
    id: 'INV-004',
    customerName: 'Mary Johnson',
    date: '2024-05-05',
    total: 301.5,
    status: 'Paid',
    items: [
      { productId: 'PROD-02', productName: 'Widget B', quantity: 2, price: 50.75 },
      { productId: 'PROD-01', productName: 'Widget A', quantity: 4, price: 50.0 },
    ],
  },
  {
    id: 'INV-005',
    customerName: 'Chris Lee',
    date: '2024-05-06',
    total: 50.75,
    status: 'Overdue',
    items: [{ productId: 'PROD-02', productName: 'Widget B', quantity: 1, price: 50.75 }],
  },
];

export const purchases: Purchase[] = [
    { id: 'PO-001', supplierName: 'Global Supplies', date: '2024-04-15', total: 1200.00, status: 'Received' },
    { id: 'PO-002', supplierName: 'Innovate Inc.', date: '2024-04-20', total: 850.50, status: 'Received' },
    { id: 'PO-003', supplierName: 'Component Co.', date: '2024-05-01', total: 2500.00, status: 'Ordered' },
    { id: 'PO-004', supplierName: 'Global Supplies', date: '2024-05-05', total: 500.00, status: 'Pending' },
];

export const inventory: InventoryItem[] = [
    { id: 'PROD-01', name: 'Widget A', sku: 'WGT-A-001', category: 'Widgets', stock: 150, reorderPoint: 50 },
    { id: 'PROD-02', name: 'Widget B', sku: 'WGT-B-001', category: 'Widgets', stock: 45, reorderPoint: 50 },
    { id: 'PROD-03', name: 'Gadget C', sku: 'GDT-C-001', category: 'Gadgets', stock: 200, reorderPoint: 75 },
    { id: 'PROD-04', name: 'Tool D', sku: 'TOL-D-001', category: 'Tools', stock: 10, reorderPoint: 20 },
    { id: 'PROD-05', name: 'Accessory E', sku: 'ACC-E-001', category: 'Accessories', stock: 0, reorderPoint: 30 },
];
