import { useId } from 'react';

export default function Input({ label, ...props }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <input
        id={id}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 focus:border-brand focus:outline-2 focus:outline-brand"
        {...props}
      />
    </div>
  );
}
