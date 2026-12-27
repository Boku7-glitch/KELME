'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Field, { formValues, TextArea } from '../../components/Field';
import { ApiError, useAuth } from '../../context/AuthContext';
import { useKelmeStore } from '../../context/KelmeStoreContext';
import { TEAM_IMAGES } from '../../data/content';

export default function TeamForm() {
  const { t } = useKelmeStore();
  const { api } = useAuth();
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState('sending');
    setError('');
    try {
      await api('/api/leads', { body: formValues(e.currentTarget) });
      setState('done');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t.networkError);
      setState('idle');
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 lg:py-16 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      <div className="flex flex-col gap-5">
        <h1 className="kelme-heading text-[28px] sm:text-[40px] leading-tight">{t.teamTitle}</h1>
        <p className="text-neutral-700 leading-relaxed">{t.teamText}</p>
        <div className="relative aspect-[4/3] bg-neutral-200 overflow-hidden">
          <Image src={TEAM_IMAGES[0]} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" loading="eager" className="object-cover" />
        </div>
      </div>
      {state === 'done' ? (
        <p role="status" className="border border-emerald-700 text-emerald-800 p-6 font-semibold">
          ✓ {t.teamSent}
        </p>
      ) : (
        <form onSubmit={submit} className="relative flex flex-col gap-4 border border-neutral-200 p-5 sm:p-8">
          <Field label={t.org} name="org" required maxLength={120} autoComplete="organization" />
          <Field label={t.fullName} name="name" required maxLength={80} autoComplete="name" />
          <Field label={t.phone} name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder={t.phoneHint} />
          <Field label={t.qty} name="qty" maxLength={20} />
          <TextArea label={t.teamNote} name="note" maxLength={1000} rows={4} />
          {error && (
            <p role="alert" className="text-[#b8121a] text-sm">
              {error}
            </p>
          )}
          <button type="submit" disabled={state === 'sending'} className="kelme-pill-btn">
            {state === 'sending' ? t.sending : t.send}
          </button>
        </form>
      )}
    </div>
  );
}
