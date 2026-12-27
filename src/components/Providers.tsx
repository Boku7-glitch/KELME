'use client';

import React from 'react';
import { AuthProvider } from '../context/AuthContext';
import { KelmeStoreProvider } from '../context/KelmeStoreContext';
import { Product } from '../types/store';

export default function Providers({ products, children }: { products: Product[]; children: React.ReactNode }) {
  return (
    <AuthProvider>
      <KelmeStoreProvider products={products}>{children}</KelmeStoreProvider>
    </AuthProvider>
  );
}
