export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian-900"
    >
      {/* Subtle architectural grid near top */}
      <div className="bg-grid-pattern absolute inset-x-0 top-0 h-[85vh] opacity-90" />

      {/* Controlled ambient gradient orbs */}
      <div className="animate-drift absolute -left-32 top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-violet-600/[0.11] blur-[120px] sm:h-[42rem] sm:w-[42rem]" />
      <div className="animate-drift-slow absolute -right-36 top-[18vh] h-[30rem] w-[30rem] rounded-full bg-cyan-500/[0.09] blur-[120px] sm:h-[38rem] sm:w-[38rem]" />
      <div className="animate-drift absolute bottom-[10vh] left-[18%] h-[28rem] w-[28rem] rounded-full bg-blue-600/[0.08] blur-[130px] sm:h-[34rem] sm:w-[34rem]" />

      {/* Ultra-fine vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, transparent 0%, rgba(7, 7, 13, 0.38) 60%, rgba(5, 5, 10, 0.78) 100%)',
        }}
      />
    </div>
  );
}
