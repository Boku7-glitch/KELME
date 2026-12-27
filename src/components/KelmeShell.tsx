'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useKelmeStore } from '../context/KelmeStoreContext';
import KelmeCartDrawer from './KelmeCartDrawer';
import KelmeCheckoutModal from './KelmeCheckoutModal';
import KelmeFooter from './KelmeFooter';
import KelmeHeader from './KelmeHeader';
import KelmePromoPopup from './KelmePromoPopup';
import KelmeQuickBuyModal from './KelmeQuickBuyModal';
import KelmeSearchDrawer from './KelmeSearchDrawer';

export default function KelmeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { panel, quickBuy } = useKelmeStore();

  if (pathname.startsWith('/admin')) return <>{children}</>;

  return (
    <>
      <KelmeHeader />
      <main id="main" className="flex-1 min-h-[60vh]">
        {children}
      </main>
      <KelmeFooter />
      {panel === 'cart' && <KelmeCartDrawer />}
      {panel === 'search' && <KelmeSearchDrawer />}
      {panel === 'checkout' && <KelmeCheckoutModal />}
      {quickBuy && <KelmeQuickBuyModal key={quickBuy.id} product={quickBuy} />}
      <KelmePromoPopup />
    </>
  );
}
