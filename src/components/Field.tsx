import React, { useId } from 'react';

const BOX =
  'w-full px-3.5 py-2.5 border border-neutral-400 bg-white text-base sm:text-sm text-black outline-none focus:border-black focus:ring-1 focus:ring-black';
const LABEL = 'block text-[13px] font-medium text-black mb-1.5';

/** A labelled input. The label is always connected, so a tap on it focuses the field. */
export default function Field({
  label,
  hint,
  className = '',
  ...props
}: { label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <input id={id} aria-describedby={hint ? `${id}-hint` : undefined} className={`${BOX} ${className}`} {...props} />
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-neutral-600 mt-1">
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, ...props }: { label: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <textarea id={id} rows={3} className={BOX} {...props} />
    </div>
  );
}

/** All text fields of a form as { name: value }. */
export const formValues = (form: HTMLFormElement) =>
  Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
