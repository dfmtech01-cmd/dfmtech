export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">

      {/* Fundo */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-black to-sky-950" />

      {/* Luz Azul */}
      <div className="absolute -top-60 -left-60 h-[700px] w-[700px] rounded-full bg-sky-500/20 blur-[180px] animate-pulse" />

      {/* Luz Verde */}
      <div className="absolute -bottom-60 -right-60 h-[700px] w-[700px] rounded-full bg-green-500/20 blur-[180px] animate-pulse" />

      {/* Grid Tecnológica */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(rgba(14,165,233,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14,165,233,.15) 1px, transparent 1px)
          `,
          backgroundSize: "45px 45px",
        }}
      />

      {/* Brilho central */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/10 blur-[150px]" />

    </div>
  );
}