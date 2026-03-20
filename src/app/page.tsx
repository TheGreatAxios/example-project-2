export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Aurora background layers */}
      <div className="aurora-bg" />
      <div className="aurora-orb aurora-orb-1" />
      <div className="aurora-orb aurora-orb-2" />
      <div className="aurora-orb aurora-orb-3" />
      <div className="grain" />

      {/* Content */}
      <div className="relative z-10">
        {/* Nav */}
        <nav className="flex items-center justify-between px-8 py-6 animate-reveal">
          <div className="font-display text-2xl font-semibold tracking-tight">
            Lumina
          </div>
          <div className="flex items-center gap-8">
            <a href="#features" className="text-fg-muted hover:text-fg transition-colors text-sm">
              Features
            </a>
            <a href="#about" className="text-fg-muted hover:text-fg transition-colors text-sm">
              About
            </a>
            <button className="px-4 py-2 text-sm font-medium rounded-full border border-white/10 hover:border-white/30 transition-colors">
              Sign In
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section className="flex flex-col items-center justify-center min-h-[80vh] px-8 text-center">
          <div className="animate-reveal delay-100">
            <span className="inline-block px-4 py-1.5 mb-8 text-xs font-medium tracking-widest uppercase rounded-full bg-white/5 border border-white/10 text-fg-muted">
              Introducing Lumina 2.0
            </span>
          </div>

          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-medium leading-none tracking-tight mb-8 animate-reveal delay-200">
            <span className="block">See</span>
            <span className="text-gradient">Beyond</span>
          </h1>

          <p className="max-w-lg text-lg text-fg-muted mb-12 animate-reveal delay-300">
            The creative tool that transforms imagination into reality.
            Powered by intuition, designed for visionaries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-reveal delay-400">
            <button className="btn-glow px-8 py-4 text-sm font-semibold rounded-full text-bg-deep">
              Start Creating
            </button>
            <button className="px-8 py-4 text-sm font-medium rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all">
              Watch Demo
            </button>
          </div>
        </section>

        {/* Floating badge */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-reveal delay-500">
          <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-bg-elevated/80 backdrop-blur-xl border border-white/5">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-accent-cyan" />
              <div className="w-6 h-6 rounded-full bg-accent-magenta" />
              <div className="w-6 h-6 rounded-full bg-accent-amber" />
            </div>
            <span className="text-sm text-fg-muted">
              <span className="text-fg font-medium">12,000+</span> creators already aboard
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
