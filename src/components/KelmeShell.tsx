'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import KelmeHeader from './KelmeHeader';
import KelmeFooter from './KelmeFooter';
import KelmeCartDrawer from './KelmeCartDrawer';
import KelmeSearchDrawer from './KelmeSearchDrawer';
import KelmeQuickBuyModal from './KelmeQuickBuyModal';
import KelmeCheckoutModal from './KelmeCheckoutModal';

export default function KelmeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <KelmeHeader />
      <main id="main" className="flex-1 min-h-[60vh]">
        {children}
      </main>
      <KelmeFooter />
      <KelmeCartDrawer />
      <KelmeSearchDrawer />
      <KelmeQuickBuyModal />
      <KelmeCheckoutModal />
    </>
  );
}
