export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-pharma-border bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-4">
        <span className="text-3xl">🧬</span>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            Pharma<span className="text-cyan-400">Guard</span>
          </h1>
          <p className="text-xs tracking-wide text-slate-400">
            Pharmacogenomic Risk Prediction System
          </p>
        </div>
      </div>
    </nav>
  );
}
