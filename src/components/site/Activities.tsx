import { motion } from "framer-motion";
import musc from "@/assets/activity-musculacao.jpg";
import cross from "@/assets/activity-crossfit.jpg";
import yoga from "@/assets/activity-yoga.jpg";
import boxe from "@/assets/activity-boxe.jpg";

const activities = [
  {
    title: "Musculação",
    desc: "Equipamentos de última geração e fichas personalizadas para hipertrofia, força e condicionamento.",
    img: musc,
    tag: "Diário",
  },
  {
    title: "CrossFit",
    desc: "WODs intensos com box completo. Comunidade forte e progressão real.",
    img: cross,
    tag: "Alta intensidade",
  },
  {
    title: "Yoga & Mobilidade",
    desc: "Equilíbrio, flexibilidade e recuperação ativa em estúdio dedicado.",
    img: yoga,
    tag: "Bem-estar",
  },
  {
    title: "Boxe & Muay Thai",
    desc: "Técnica, cardio e força num ringue profissional com treinadores certificados.",
    img: boxe,
    tag: "Combate",
  },
];

export const Activities = () => {
  return (
    <section id="atividades" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">
            ⟶ Modalidades
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase mt-4 leading-none">
            Treine do seu
            <br />
            <span className="text-gradient-primary">próprio jeito</span>
          </h2>
          <p className="text-muted-foreground mt-6 text-lg">
            Mais de 50 aulas semanais conduzidas por especialistas. Encontre o
            seu ritmo, supere seus limites.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-sm bg-card border border-border hover:border-primary/60 transition-smooth"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={a.img}
                  alt={`Aula de ${a.title} na Iron Forge`}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={1024}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
                />
                <div className="absolute inset-0 bg-gradient-overlay" />
              </div>
              <div className="absolute top-4 left-4">
                <span className="text-[10px] uppercase tracking-widest px-2 py-1 bg-primary text-primary-foreground font-bold">
                  {a.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-3xl uppercase font-bold mb-2 group-hover:text-primary transition-smooth">
                  {a.title}
                </h3>
                <p className="text-sm text-muted-foreground">{a.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
