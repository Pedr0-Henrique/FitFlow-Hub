import { useState, useEffect } from "react";
import { Menu, X, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#atividades", label: "Atividades" },
  { href: "#planos", label: "Planos" },
  { href: "#matricula", label: "Matrícula" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-smooth",
        scrolled ? "bg-background/85 backdrop-blur-lg border-b border-border" : "bg-transparent"
      )}
    >
      <nav className="container mx-auto flex items-center justify-between h-20 px-4">
        <a href="#inicio" className="flex items-center gap-2 group">
          <Dumbbell className="h-7 w-7 text-primary group-hover:rotate-12 transition-smooth" />
          <span className="font-display text-2xl font-bold tracking-wider">
            IRON<span className="text-primary">FORGE</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-display uppercase tracking-wider text-sm hover:text-primary transition-smooth"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button variant="hero" size="default" asChild>
            <a href="#matricula">Matricule-se</a>
          </Button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border">
          <ul className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block font-display uppercase tracking-wider py-2 hover:text-primary transition-smooth"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <Button variant="hero" asChild>
              <a href="#matricula" onClick={() => setOpen(false)}>Matricule-se</a>
            </Button>
          </ul>
        </div>
      )}
    </header>
  );
};
