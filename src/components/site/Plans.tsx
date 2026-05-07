import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Start",
    price: "89",
    period: "/mês",
    desc: "Para quem está começando a jornada.",
    features: [
      "Acesso à musculação",
      "1 unidade",
      "Avaliação física inicial",
      "App de treinos",
    ],
    cta: "Quero começar",
    highlight: false,
  },
  {
    name: "Pro",
    price: "149",
    period: "/mês",
    desc: "O equilíbrio perfeito entre performance e flexibilidade.",
    features: [
      "Tudo do Start",
      "Todas as modalidades",
      "Acesso a 5 unidades",
      "Aulas em grupo ilimitadas",
      "Acompanhamento mensal",
    ],
    cta: "Escolher Pro",
    highlight: true,
  },
  {
    name: "Elite",
    price: "249",
    period: "/mês",
    desc: "Para quem não aceita nada além do extraordinário.",
    features: [
      "Tudo do Pro",
      "Acesso a todas as unidades 24/7",
      "Personal trainer 4x/mês",
      "Plano nutricional",
      "Acesso à área VIP & spa",
    ],
    cta: "Quero ser Elite",
    highlight: false,
  },
];

export const Plans = () => {
  return (
    <section id="planos" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">
            ⟶ Planos
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase mt-4 leading-none">
            Escolha sua <span className="text-gradient-primary">arena</span>
          </h2>
          <p className="text-muted-foreground mt-6 text-lg">
            Sem fidelidade. Sem letras miúdas. Cancele quando quiser.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "relative rounded-sm p-8 border transition-smooth flex flex-col",
                p.highlight
                  ? "bg-gradient-card border-primary shadow-glow lg:scale-105 lg:-translate-y-2"
                  : "bg-card border-border hover:border-primary/40"
              )}
            >
              {p.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs uppercase tracking-widest font-bold px-4 py-1.5">
                    <Zap className="h-3 w-3" /> Mais popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-3xl uppercase font-bold">{p.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{p.desc}</p>
              </div>

              <div className="mb-8 pb-8 border-b border-border">
                <span className="text-sm text-muted-foreground">R$</span>
                <span className="font-display text-6xl font-bold mx-1">{p.price}</span>
                <span className="text-sm text-muted-foreground">{p.period}</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={p.highlight ? "hero" : "outlineNeon"}
                size="lg"
                className="w-full"
                asChild
              >
                <a href="#matricula">{p.cta}</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
