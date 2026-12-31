export default function Navbar({ children }) {
  return (
    <header className="flex items-center justify-between bg-brand px-6 py-3 text-white">
      <span className="font-semibold">MERN Auth Kit</span>
      {children}
    </header>
  );
}
