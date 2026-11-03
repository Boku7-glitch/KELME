'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import KelmeHeader from './KelmeHeader';
import KelmeFooter from './KelmeFooter';
import KelmeAccountHeader from './KelmeAccountHeader';
import KelmeAccountFooter from './KelmeAccountFooter';
import KelmeCartDrawer from './KelmeCartDrawer';
import KelmeSearchDrawer from './KelmeSearchDrawer';
import KelmeQuickBuyModal from './KelmeQuickBuyModal';
import KelmeCheckoutModal from './KelmeCheckoutModal';
import KelmePromoPopup from './KelmePromoPopup';

export default function KelmeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const isAccount = pathname === '/account' || pathname?.startsWith('/account/');

  if (isAdmin) {
    return <>{children}</>;
  }

  if (isAccount) {
    return (
      <div className="min-h-screen flex flex-col bg-white text-black font-sans">
        <KelmeAccountHeader />
        <main className="flex-1 flex flex-col justify-start">
          {children}
        </main>
        <KelmeAccountFooter />
        <KelmeCartDrawer />
        <KelmeSearchDrawer />
        <KelmeQuickBuyModal />
        <KelmeCheckoutModal />
      </div>
    );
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
      <KelmePromoPopup />
    </>
  );
}
