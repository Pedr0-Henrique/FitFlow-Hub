import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Flame } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";

export const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Atleta treinando na academia Iron Forge"
          className="w-full h-full object-cover"
          width={1920}
          height={1280}
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      {/* Decorative big text */}
      <div className="absolute -bottom-8 left-0 right-0 pointer-events-none overflow-hidden">
        <div className="font-display text-[18vw] leading-none font-bold text-stroke opacity-20 whitespace-nowrap">
          NO LIMITS
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm">
            <Flame className="h-4 w-4 text-primary" />
            <span className="text-xs uppercase tracking-widest font-medium text-primary">
              Mais que uma academia. Um ritual.
            </span>
          </div>

          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold uppercase leading-[0.9] mb-6">
            Forje seu
            <br />
            <span className="text-gradient-primary">corpo. mente.</span>
            <br />
            destino.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Treinos de alta performance, instrutores de elite e uma comunidade
            que não aceita o comum. A sua melhor versão começa aqui.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#matricula">
                Comece agora <ArrowRight className="ml-1" />
              </a>
            </Button>
            <Button variant="outlineNeon" size="xl" asChild>
              <a href="#planos">Ver planos</a>
            </Button>
          </div>

          <div className="flex gap-10 mt-16">
            {[
              { n: "12k+", l: "Alunos ativos" },
              { n: "50+", l: "Aulas semanais" },
              { n: "24/7", l: "Acesso total" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl md:text-5xl font-bold text-primary">
                  {s.n}
                </div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
