'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKelmeStore } from '../../../context/KelmeStoreContext';
import { UI_STRINGS } from '../../../data/kelmeOfficialData';

export default function LoginPage() {
  const { lang, user, setUser, logout } = useKelmeStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const t = UI_STRINGS[lang];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      setUser({
        email,
        name: email.split('@')[0],
      });
      setIsLoading(false);
      router.push('/');
    }, 500);
  };

  if (user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center flex flex-col gap-6">
        <h1 className="kelme-heading text-2xl text-black">
          {lang === 'ka' ? 'მოგესალმებით!' : 'My Account'}
        </h1>
        <div className="p-6 bg-neutral-50 border border-neutral-200 rounded">
          <p className="text-sm text-black/70 mb-1">
            {lang === 'ka' ? 'შესული ხართ როგორც:' : 'Logged in as:'}
          </p>
          <p className="font-bold text-base text-black mb-4">{user.email}</p>
          <p className="text-xs text-black/60">
            {lang === 'ka'
              ? 'თქვენი შეკვეთების ისტორია და სტატუსი აქ გამოჩნდება.'
              : 'Your order history and account details will appear here.'}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link href="/" className="kelme-pill-btn justify-center font-bold">
            {lang === 'ka' ? 'მაღაზიაში დაბრუნება' : 'Back to Shop'}
          </Link>
          <button
            type="button"
            onClick={logout}
            className="text-xs uppercase font-semibold text-black/60 hover:text-[#ed1c24] underline cursor-pointer"
          >
            {lang === 'ka' ? 'გამოსვლა' : 'Log Out'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="flex flex-col gap-8">
        <div className="text-center flex flex-col gap-2">
          <h1 className="kelme-heading text-[28px] sm:text-[34px] text-black">
            {t.loginTitle}
          </h1>
          <p className="text-sm text-black/60">
            {t.loginPrompt}
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-black mb-1.5">
              Email *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@mail.com"
              className="w-full px-4 py-3 border border-neutral-300 rounded-none text-sm outline-none focus:border-black"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-black">
                {t.passwordPlaceholder} *
              </label>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert(lang === 'ka' ? 'პაროლის აღდგენის ინსტრუქცია გამოგზავნილია მეილზე!' : 'Password reset instructions have been sent to your email.');
                }}
                className="text-xs text-black/60 hover:text-black underline"
              >
                {t.forgotPasswordText}
              </a>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-neutral-300 rounded-none text-sm outline-none focus:border-black"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="kelme-pill-btn w-full mt-3 py-3.5 justify-center font-bold text-sm uppercase tracking-wider disabled:opacity-50"
          >
            {isLoading
              ? lang === 'ka'
                ? 'შესვლა...'
                : 'Signing In...'
              : t.loginBtn}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-neutral-200 flex flex-col gap-2">
          <p className="text-sm text-black/70">
            {lang === 'ka' ? 'არ გაქვთ ანგარიში?' : "Don't have an account?"}
          </p>
          <Link
            href="/account/register"
            className="text-sm font-bold text-black hover:opacity-70 underline uppercase tracking-wider"
          >
            {lang === 'ka' ? 'დარეგისტრირდით ახლავე' : 'Create an account'}
          </Link>
        </div>
      </div>
    </div>
  );
}
