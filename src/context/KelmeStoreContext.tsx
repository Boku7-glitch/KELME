'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  KelmeLang,
  COUNTRIES_LIST,
  KelmeProductItem,
} from '../data/kelmeOfficialData';

export interface CartItem {
  product: KelmeProductItem;
  size: string;
  quantity: number;
}

export interface KelmeCountry {
  code: string;
  name: string;
  currency: string;
  rate: number;
  symbol: string;
}

export interface KelmeUser {
  email: string;
  name?: string;
  phone?: string;
}

interface KelmeStoreContextType {
  lang: KelmeLang;
  setLang: (lang: KelmeLang) => void;
  selectedCountry: KelmeCountry;
  setSelectedCountry: (country: KelmeCountry) => void;
  formatMoney: (amountEur: number) => string;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: KelmeProductItem, size: string, quantity?: number) => void;
  updateCartQty: (index: number, delta: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  quickBuyProduct: KelmeProductItem | null;
  openQuickBuy: (product: KelmeProductItem) => void;
  closeQuickBuy: () => void;
  user: KelmeUser | null;
  setUser: (user: KelmeUser | null) => void;
  logout: () => void;
}

const KelmeStoreContext = createContext<KelmeStoreContextType | undefined>(undefined);

const defaultCountry = COUNTRIES_LIST.find((c) => c.code === 'GE') || COUNTRIES_LIST[0];

export function KelmeStoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<KelmeLang>('ka');
  const [selectedCountry, setSelectedCountry] = useState<KelmeCountry>(defaultCountry);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickBuyProduct, setQuickBuyProduct] = useState<KelmeProductItem | null>(null);
  const [user, setUserState] = useState<KelmeUser | null>(null);

  // Initialize from localStorage safely on client
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('kelme_lang') as KelmeLang;
      if (savedLang === 'en' || savedLang === 'ka') {
        setLangState(savedLang);
      }
      const savedCart = localStorage.getItem('kelme_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
      const savedUser = localStorage.getItem('kelme_user');
      if (savedUser) {
        setUserState(JSON.parse(savedUser));
      } else {
        const defaultUser: KelmeUser = {
          email: 'sababokuchava2009@gmail.com',
          name: 'Saba Bokuchava',
        };
        setUserState(defaultUser);
        localStorage.setItem('kelme_user', JSON.stringify(defaultUser));
      }
    } catch {
      // ignore
    }
  }, []);

  const setLang = (newLang: KelmeLang) => {
    setLangState(newLang);
    try {
      localStorage.setItem('kelme_lang', newLang);
    } catch {
      // ignore
    }
  };

  const setUser = (newUser: KelmeUser | null) => {
    setUserState(newUser);
    try {
      if (newUser) {
        localStorage.setItem('kelme_user', JSON.stringify(newUser));
      } else {
        localStorage.removeItem('kelme_user');
      }
    } catch {
      // ignore
    }
  };

  const logout = () => {
    setUser(null);
  };

  const persistCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    try {
      localStorage.setItem('kelme_cart', JSON.stringify(updatedCart));
    } catch {
      // ignore
    }
  };

  const formatMoney = (amountEur: number): string => {
    const converted = amountEur * selectedCountry.rate;
    if (selectedCountry.code === 'GE') {
      return `${converted.toFixed(2)} ${selectedCountry.symbol}`;
    }
    return `${converted.toFixed(2)} ${selectedCountry.symbol}`;
  };

  const addToCart = (product: KelmeProductItem, size: string, quantity = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      let nextCart: CartItem[];
      if (existingIdx >= 0) {
        nextCart = prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        nextCart = [...prev, { product, size, quantity }];
      }
      try {
        localStorage.setItem('kelme_cart', JSON.stringify(nextCart));
      } catch {
        // ignore
      }
      return nextCart;
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) => {
      const nextCart = prev
        .map((item, idx) => {
          if (idx === index) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
      try {
        localStorage.setItem('kelme_cart', JSON.stringify(nextCart));
      } catch {
        // ignore
      }
      return nextCart;
    });
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => {
      const nextCart = prev.filter((_, idx) => idx !== index);
      try {
        localStorage.setItem('kelme_cart', JSON.stringify(nextCart));
      } catch {
        // ignore
      }
      return nextCart;
    });
  };

  const clearCart = () => {
    persistCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.salePrice * item.quantity,
    0
  );

  const openQuickBuy = (product: KelmeProductItem) => {
    setQuickBuyProduct(product);
  };

  const closeQuickBuy = () => {
    setQuickBuyProduct(null);
  };

  return (
    <KelmeStoreContext.Provider
      value={{
        lang,
        setLang,
        selectedCountry,
        setSelectedCountry,
        formatMoney,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        quickBuyProduct,
        openQuickBuy,
        closeQuickBuy,
        user,
        setUser,
        logout,
      }}
    >
      {children}
    </KelmeStoreContext.Provider>
  );
}

export function useKelmeStore() {
  const ctx = useContext(KelmeStoreContext);
  if (!ctx) {
    throw new Error('useKelmeStore must be used within a KelmeStoreProvider');
  }
  return ctx;
}
