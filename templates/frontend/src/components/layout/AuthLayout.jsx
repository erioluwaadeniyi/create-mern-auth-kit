export default function AuthLayout({ title, footer, children }) {
  return (
    <main className="grid min-h-screen md:grid-cols-[2fr_3fr]">
      <aside className="flex items-end bg-brand p-6 text-white md:p-12">
        <p className="max-w-xs border-l-4 border-key pl-4 text-xl font-semibold md:text-3xl">MERN Auth Kit</p>
      </aside>
      <section className="flex items-start justify-center px-6 py-10 md:items-center">
        <div className="w-full max-w-sm">
          <h1 className="mb-6 text-2xl font-bold">{title}</h1>
          {children}
          <p className="mt-6 text-sm text-slate-600">{footer}</p>
        </div>
      </section>
    </main>
  );
}
