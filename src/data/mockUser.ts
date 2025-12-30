import { Product } from "@/types";
import { mockProducts } from "./mockData";

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  country: string;
  postalCode: string;
  phone: string;
  type: 'billing' | 'shipping';
}

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  variantId: string;
  price: number;
}

export interface Order {
  id: string;
  displayId: number;
  date: string; // ISO date string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'awaiting' | 'refunded';
  total: number;
  items: OrderItem[];
  shippingAddress: Address;
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
}

// --- MOCK DATA ---

export const mockUser: UserProfile = {
  id: 'usr_01',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  addresses: [
    {
      id: 'addr_01',
      firstName: 'John',
      lastName: 'Doe',
      address1: '123 Fashion Blvd',
      city: 'New York',
      country: 'USA',
      postalCode: '10001',
      phone: '+1 (555) 123-4567',
      type: 'shipping'
    }
  ]
};

export const mockOrders: Order[] = [
  {
    id: 'ord_01hq8',
    displayId: 1024,
    date: '2024-12-28T14:30:00Z',
    status: 'processing',
    paymentStatus: 'paid',
    total: 12500, // $125.00
    shippingAddress: mockUser.addresses[0],
    items: [
      {
        id: 'item_01',
        product: mockProducts[0],
        variantId: mockProducts[0].variants[0].id,
        quantity: 1,
        price: 4500
      },
      {
        id: 'item_02',
        product: mockProducts[1],
        variantId: mockProducts[1].variants[0].id,
        quantity: 2,
        price: 4000
      }
    ]
  },
  {
    id: 'ord_00ab1',
    displayId: 1023,
    date: '2024-12-15T09:15:00Z',
    status: 'delivered',
    paymentStatus: 'paid',
    total: 8500, // $85.00
    shippingAddress: mockUser.addresses[0],
    items: [
      {
        id: 'item_03',
        product: mockProducts[2],
        variantId: mockProducts[2].variants[0].id,
        quantity: 1,
        price: 8500
      }
    ]
  }
];
