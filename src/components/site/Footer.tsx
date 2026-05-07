import { Dumbbell, Instagram, Facebook, Youtube } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <a href="#inicio" className="flex items-center gap-2">
              <Dumbbell className="h-7 w-7 text-primary" />
              <span className="font-display text-2xl font-bold tracking-wider">
                IRON<span className="text-primary">FORGE</span>
              </span>
            </a>
            <p className="text-muted-foreground mt-4 max-w-sm">
              Mais que uma academia. Uma forja onde sua melhor versão é construída
              dia após dia.
            </p>
          </div>

          <div>
            <h4 className="font-display uppercase tracking-wider text-sm mb-4">Endereço</h4>
            <p className="text-sm text-muted-foreground">
              Av. Paulista, 1000<br />
              São Paulo — SP<br />
              Aberto 24/7
            </p>
          </div>

          <div>
            <h4 className="font-display uppercase tracking-wider text-sm mb-4">Contato</h4>
            <p className="text-sm text-muted-foreground">
              contato@ironforge.com<br />
              (11) 4002-8922
            </p>
            <div className="flex gap-3 mt-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social" className="p-2 border border-border hover:border-primary hover:text-primary transition-smooth">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Iron Forge. Todos os direitos reservados.</p>
          <p className="font-display uppercase tracking-widest">Forjado para vencer.</p>
        </div>
      </div>
    </footer>
  );
};
