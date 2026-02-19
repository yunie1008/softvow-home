import HomeContent from "./components/HomeContent";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F9F8] text-[#1F2933]">
      {/* Header (그대로 유지) */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="font-semibold">SoftVow</div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a className="hover:opacity-70" href="#features">Features</a>
            <a className="hover:opacity-70" href="#samples">Samples</a>
            <a className="hover:opacity-70" href="#pricing">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="rounded-full px-4 py-2 text-sm transition hover:bg-primary-light">
              Login
            </button>
            <button className="rounded-full bg-primary-cta px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-cta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
              Start free
            </button>
          </div>
        </div>
      </header>

      {/* ✅ 여기만 코덱스로 계속 갈아끼우면 됨 */}
      <HomeContent />

      {/* Footer (그대로 유지) */}
      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-[#6B7280]">
          © {new Date().getFullYear()} SoftVow. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
