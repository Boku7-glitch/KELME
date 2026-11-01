'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKelmeStore } from '../../../context/KelmeStoreContext';

export default function LoginPage() {
  const { lang, setUser } = useKelmeStore();
  const [email, setEmail] = useState('sababokuchava2009@gmail.com');
  const [password, setPassword] = useState('••••••••');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const isKa = lang === 'ka';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      setUser({
        email: email.trim(),
        name: email.split('@')[0],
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
            {isKa ? 'შესვლა' : 'Sign in'}
          </h1>
          <p className="text-[14px] text-neutral-500 mt-1">
            {isKa
              ? 'შეიყვანეთ თქვენი ელ-ფოსტა ანგარიშზე წვდომისთვის.'
              : 'Enter your email to access your orders and profile.'}
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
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
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-[13px] font-medium text-black">
                {isKa ? 'პაროლი' : 'Password'}
              </label>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert(isKa ? 'ერთჯერადი კოდი გამოგზავნილია მეილზე!' : 'Login code sent to email!');
                }}
                className="text-[12px] text-[#005bd3] hover:underline"
              >
                {isKa ? 'დაგავიწყდათ პაროლი?' : 'Forgot password?'}
              </a>
            </div>
            <input
              type="password"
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
                ? 'შესვლა...'
                : 'Signing in...'
              : isKa
              ? 'გაგრძელება'
              : 'Continue'}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-neutral-200">
          <p className="text-[13px] text-neutral-500">
            {isKa ? 'არ გაქვთ ანგარიში?' : "Don't have an account?"}{' '}
            <Link
              href="/account/register"
              className="text-[#005bd3] hover:underline font-medium"
            >
              {isKa ? 'დარეგისტრირდით' : 'Sign up'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
