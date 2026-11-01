'use client';

import React from 'react';
import { StoreProvider } from '../context/StoreContext';
import { KelmeStoreProvider } from '../context/KelmeStoreContext';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <KelmeStoreProvider>
        {children}
      </KelmeStoreProvider>
    </StoreProvider>
  );
}
