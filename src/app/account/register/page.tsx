'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKelmeStore } from '../../../context/KelmeStoreContext';

export default function RegisterPage() {
  const { lang, setUser } = useKelmeStore();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const isKa = lang === 'ka';

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      setUser({
        email: email.trim(),
        name: `${firstName} ${lastName}`.trim() || email.split('@')[0],
      });
      setIsLoading(false);
      router.push('/account');
    }, 400);
  };

  return (
    <div className="w-full max-w-[440px] mx-auto px-6 py-12 sm:py-20">
      <div className="rounded-[20px] border border-[#e1e3e5] bg-white p-7 sm:p-9 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col gap-6">
        <div>
          <h1 className="kelme-heading text-[24px] sm:text-[26px] text-black font-bold">
            {isKa ? 'რეგისტრაცია' : 'Create account'}
          </h1>
          <p className="text-[14px] text-neutral-500 mt-1">
            {isKa
              ? 'დარეგისტრირდით შეკვეთების სამართავად.'
              : 'Sign up to manage your orders and track shipments.'}
          </p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-black mb-1.5">
                {isKa ? 'სახელი' : 'First name'}
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                className="w-full px-3.5 py-2.5 border border-[#babfc3] rounded-lg text-sm outline-none focus:border-[#005bd3] focus:ring-1 focus:ring-[#005bd3] transition-all"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-black mb-1.5">
                {isKa ? 'გვარი' : 'Last name'}
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                className="w-full px-3.5 py-2.5 border border-[#babfc3] rounded-lg text-sm outline-none focus:border-[#005bd3] focus:ring-1 focus:ring-[#005bd3] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-black mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 border border-[#babfc3] rounded-lg text-sm outline-none focus:border-[#005bd3] focus:ring-1 focus:ring-[#005bd3] transition-all"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-black mb-1.5">
              {isKa ? 'პაროლი' : 'Password'}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 border border-[#babfc3] rounded-lg text-sm outline-none focus:border-[#005bd3] focus:ring-1 focus:ring-[#005bd3] transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 rounded-lg bg-[#005bd3] hover:bg-[#004bb3] text-white text-[14px] font-semibold transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
          >
            {isLoading
              ? isKa
                ? 'რეგისტრაცია...'
                : 'Creating...'
              : isKa
              ? 'შექმნა'
              : 'Create account'}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-neutral-200">
          <p className="text-[13px] text-neutral-500">
            {isKa ? 'უკვე გაქვთ ანგარიში?' : 'Already have an account?'}{' '}
            <Link
              href="/account/login"
              className="text-[#005bd3] hover:underline font-medium"
            >
              {isKa ? 'შესვლა' : 'Sign in'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
