export default function Spinner({ fullScreen = false }) {
  const spinner = (
    <span role="status" aria-label="Loading" className="inline-block size-5 animate-spin rounded-full border-2 border-current border-r-transparent" />
  );
  return fullScreen ? <div className="grid min-h-screen place-items-center text-brand">{spinner}</div> : spinner;
}
