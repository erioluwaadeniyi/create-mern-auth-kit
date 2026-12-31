import Spinner from './Spinner.jsx';

export default function Button({ loading = false, className = '', children, disabled, type = 'button', ...props }) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 ${className}`}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
