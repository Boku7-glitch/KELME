'use client';

import React, { useEffect, useRef } from 'react';

const PLACE = {
  center: 'm-auto w-[calc(100%-2rem)] max-h-[92dvh] kelme-modal-pop',
  right: 'ml-auto mr-0 my-0 h-dvh max-h-dvh w-full max-w-[440px] kelme-drawer-right',
  left: 'mr-auto ml-0 my-0 h-dvh max-h-dvh w-full max-w-[340px] kelme-drawer-left',
  top: 'mx-0 mt-0 mb-auto w-full max-w-none kelme-mega-menu-enter',
};

/**
 * Every popup and drawer on the site. It is the browser's own <dialog>, which already closes with
 * Escape, keeps the keyboard inside and returns the focus afterwards.
 */
export default function Dialog({
  label,
  onClose,
  place = 'center',
  className = '',
  children,
}: {
  label: string;
  onClose: () => void;
  place?: keyof typeof PLACE;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // A click on the dark area hits the <dialog> itself, not something inside it. The press must
      // start there too: selecting text and letting go outside must not close a half-filled form.
      onPointerDown={(e) => {
        pressedOutside.current = e.target === ref.current;
      }}
      onClick={(e) => {
        if (e.target === ref.current && pressedOutside.current) onClose();
      }}
      className={`kelme-dialog bg-white text-black shadow-2xl overflow-y-auto ${PLACE[place]} ${className}`}
    >
      {children}
    </dialog>
  );
}

export function CloseButton({ label, onClick, className = '' }: { label: string; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`grid place-items-center w-10 h-10 text-xl opacity-60 hover:opacity-100 transition-opacity cursor-pointer ${className}`}
    >
      ✕
    </button>
  );
}
