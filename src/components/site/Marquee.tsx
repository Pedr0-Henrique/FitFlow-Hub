const items = ["Sem limites", "Performance", "Disciplina", "Foco", "Energia", "Resultado", "Suor", "Conquista"];

export const Marquee = () => {
  const loop = [...items, ...items];
  return (
    <div className="border-y border-border bg-background py-6 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {loop.map((w, i) => (
          <span key={i} className="font-display text-3xl md:text-5xl uppercase font-bold mx-8 flex items-center gap-8">
            {w}
            <span className="text-primary">●</span>
          </span>
        ))}
      </div>
    </div>
  );
};
