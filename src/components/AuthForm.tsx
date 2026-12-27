'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useKelmeStore } from '../context/KelmeStoreContext';
import { authErrorText } from '../lib/authErrors';
import { isEmail } from '../lib/isEmail';
import Field, { formValues } from './Field';

export default function AuthForm({ mode, next }: { mode: 'login' | 'register'; next: string }) {
  const { lang, t } = useKelmeStore();
  const { enabled, ready, user, signIn, register, resetPassword } = useAuth();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const isLogin = mode === 'login';

  useEffect(() => {
    if (user && !busy) router.replace(next);
  }, [user, busy, next, router]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = formValues(e.currentTarget);
    // Not trimmed: a space may be part of the password.
    const password = String(new FormData(e.currentTarget).get('password'));
    setBusy(true);
    setError('');
    setInfo('');
    try {
      if (isLogin) await signIn(v.email, password);
      else await register(v.name, v.email, password);
    } catch (err) {
      setError(authErrorText(err, lang));
    }
    setBusy(false);
  };

  const forgot = async (form: HTMLFormElement | null) => {
    const email = form ? formValues(form).email : '';
    setError('');
    setInfo('');
    if (!email) return setError(t.enterEmailFirst);
    // Firebase answers "sent" for a mistyped address too, so check it here.
    if (!isEmail(email)) return setError(authErrorText({ code: 'auth/invalid-email' }, lang));
    try {
      await resetPassword(email);
      setInfo(t.resetSent);
    } catch (err) {
      // Never reveal whether this e-mail has an account.
      if ((err as { code?: string }).code === 'auth/user-not-found') setInfo(t.resetSent);
      else setError(authErrorText(err, lang));
    }
  };

  return (
    <div className="max-w-[440px] mx-auto px-5 py-12 sm:py-20">
      <h1 className="kelme-heading text-[26px]">{isLogin ? t.login : t.register}</h1>
      <p className="text-neutral-700 mt-1 mb-6">{isLogin ? t.loginText : t.registerText}</p>
      {!enabled ? (
        <p role="status" className="border border-neutral-300 bg-neutral-50 p-4">
          {t.authOff}
        </p>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4">
          {!isLogin && <Field label={t.fullName} name="name" required minLength={2} maxLength={80} autoComplete="name" />}
          <Field label={t.email} name="email" type="email" required autoComplete="email" />
          <Field
            label={t.password}
            name="password"
            type="password"
            required
            minLength={isLogin ? undefined : 8}
            hint={isLogin ? undefined : t.passwordHint}
            autoComplete={isLogin ? 'current-password' : 'new-password'}
          />
          {isLogin && (
            <button type="button" onClick={(e) => forgot(e.currentTarget.form)} className="self-start underline text-sm py-1 cursor-pointer">
              {t.forgot}
            </button>
          )}
          {error && <p role="alert" className="text-[#b8121a] text-sm">{error}</p>}
          {info && <p role="status" className="text-emerald-800 text-sm">{info}</p>}
          <button type="submit" disabled={busy || !ready} className="kelme-pill-btn w-full">
            {busy ? t.wait : isLogin ? t.login : t.register}
          </button>
        </form>
      )}
      <p className="text-sm mt-6 pt-5 border-t border-neutral-200">
        {isLogin ? t.noAccount : t.haveAccount}{' '}
        <Link href={`/account/${isLogin ? 'register' : 'login'}?next=${encodeURIComponent(next)}`} className="underline font-semibold">
          {isLogin ? t.register : t.login}
        </Link>
      </p>
    </div>
  );
}
