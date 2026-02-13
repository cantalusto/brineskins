export function Footer() {
  return (
    <footer className="relative bg-background overflow-hidden">
      {/* Gradient top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-8 bg-primary/5 blur-[40px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="BrineSkins" className="h-8 w-auto opacity-60" />
            <span className="font-display font-bold text-sm tracking-tighter uppercase text-white/40">
              BRINE<span className="text-primary/50">SKINS</span>
            </span>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-6 text-xs font-mono text-muted-foreground/50">
            <a href="/generate" className="hover:text-primary transition-colors">Generate</a>
            <span className="text-white/10">|</span>
            <a href="/gallery" className="hover:text-primary transition-colors">Gallery</a>
            <span className="text-white/10">|</span>
            <a href="/dashboard" className="hover:text-primary transition-colors">Dashboard</a>
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

          <p className="text-[11px] text-muted-foreground/30 font-mono">
            Not affiliated with Mojang or Microsoft
          </p>
        </div>
      </div>
    </footer>
  );
}
