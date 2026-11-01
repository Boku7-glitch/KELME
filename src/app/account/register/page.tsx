'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKelmeStore } from '../../../context/KelmeStoreContext';
import { UI_STRINGS } from '../../../data/kelmeOfficialData';

export default function RegisterPage() {
  const { lang, setUser } = useKelmeStore();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const t = UI_STRINGS[lang];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      setUser({
        email,
        name: `${firstName} ${lastName}`.trim() || email.split('@')[0],
      });
      setIsLoading(false);
      router.push('/');
    }, 500);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="flex flex-col gap-8">
        <div className="text-center flex flex-col gap-2">
          <h1 className="kelme-heading text-[28px] sm:text-[34px] text-black">
            {lang === 'ka' ? 'რეგისტრაცია' : 'Create Account'}
          </h1>
          <p className="text-sm text-black/60">
            {t.createAccountPrompt}
          </p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-black mb-1.5">
                {lang === 'ka' ? 'სახელი' : 'First Name'}
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                className="w-full px-4 py-3 border border-neutral-300 rounded-none text-sm outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-black mb-1.5">
                {lang === 'ka' ? 'გვარი' : 'Last Name'}
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                className="w-full px-4 py-3 border border-neutral-300 rounded-none text-sm outline-none focus:border-black"
              />
            </div>
          </div>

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
            <label className="block text-xs font-semibold uppercase tracking-wider text-black mb-1.5">
              {t.passwordPlaceholder} *
            </label>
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
                ? 'რეგისტრაცია...'
                : 'Creating...'
              : lang === 'ka'
              ? 'ანგარიშის შექმნა'
              : 'Create Account'}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-neutral-200 flex flex-col gap-2">
          <p className="text-sm text-black/70">
            {lang === 'ka' ? 'უკვე გაქვთ ანგარიში?' : 'Already have an account?'}
          </p>
          <Link
            href="/account/login"
            className="text-sm font-bold text-black hover:opacity-70 underline uppercase tracking-wider"
          >
            {t.loginBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
