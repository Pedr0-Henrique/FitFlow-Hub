import { lazy, Suspense, useEffect } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";

// Lazy load below-the-fold sections for faster initial paint
const Activities = lazy(() => import("@/components/site/Activities").then(m => ({ default: m.Activities })));
const Plans = lazy(() => import("@/components/site/Plans").then(m => ({ default: m.Plans })));
const Enrollment = lazy(() => import("@/components/site/Enrollment").then(m => ({ default: m.Enrollment })));
const Footer = lazy(() => import("@/components/site/Footer").then(m => ({ default: m.Footer })));

const SectionFallback = () => (
  <div className="py-32 flex items-center justify-center">
    <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Index = () => {
  useEffect(() => {
    // Per-section meta is set on hash change for sharable deep links
    const titles: Record<string, { t: string; d: string }> = {
      "#inicio": {
        t: "Iron Forge — Academia de alta performance",
        d: "Forje seu corpo, mente e destino. Treinos de elite 24/7.",
      },
      "#atividades": {
        t: "Modalidades — Musculação, CrossFit, Yoga e Boxe | Iron Forge",
        d: "Mais de 50 aulas semanais com instrutores de elite. Encontre seu treino ideal.",
      },
      "#planos": {
        t: "Planos a partir de R$89/mês — sem fidelidade | Iron Forge",
        d: "Start, Pro ou Elite. Escolha sua arena. Cancele quando quiser.",
      },
      "#matricula": {
        t: "Matrícula online em 2 minutos | Iron Forge",
        d: "Sem taxa de matrícula. Primeira aula grátis. Comece hoje mesmo.",
      },
    };

    const apply = () => {
      const hash = window.location.hash || "#inicio";
      const meta = titles[hash] ?? titles["#inicio"];
      document.title = meta.t;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", meta.d);
    };

    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Marquee />
      <Suspense fallback={<SectionFallback />}>
        <Activities />
        <Plans />
        <Enrollment />
        <Footer />
      </Suspense>
    </main>
  );
};

export default Index;
