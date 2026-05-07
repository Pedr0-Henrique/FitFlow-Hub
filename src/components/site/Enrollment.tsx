import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Nome muito curto").max(80, "Máx. 80 caracteres"),
  email: z.string().trim().email("E-mail inválido").max(120),
  phone: z.string().trim().min(8, "Telefone inválido").max(20),
  plan: z.enum(["start", "pro", "elite"], { required_error: "Escolha um plano" }),
  goal: z.string().trim().max(200).optional(),
});

type FormData = z.infer<typeof schema>;

export const Enrollment = () => {
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { plan: undefined as unknown as FormData["plan"] },
  });

  const plan = watch("plan");

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("Matrícula:", data);
    toast.success("Matrícula enviada! Entraremos em contato.");
    setSuccess(true);
    reset();
  };

  return (
    <section id="matricula" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute -top-20 right-0 font-display text-[14vw] leading-none font-bold text-stroke opacity-10 pointer-events-none whitespace-nowrap">
        JOIN US
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-medium">
              ⟶ Matrícula online
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase mt-4 leading-none">
              Pronto para o
              <br />
              <span className="text-gradient-primary">próximo nível?</span>
            </h2>
            <p className="text-muted-foreground mt-6 text-lg">
              Preencha em menos de 2 minutos. Você recebe a confirmação por e-mail
              e já pode treinar no mesmo dia.
            </p>

            <ul className="mt-10 space-y-4">
              {[
                "Sem taxa de matrícula",
                "Primeira aula experimental grátis",
                "Cancele quando quiser",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="text-foreground/90">{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-gradient-card border border-border rounded-sm p-8 md:p-10 shadow-card"
          >
            {success ? (
              <div className="text-center py-12">
                <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse-glow" />
                <h3 className="font-display text-3xl uppercase font-bold">Bem-vindo à arena!</h3>
                <p className="text-muted-foreground mt-2 mb-6">
                  Sua matrícula foi recebida. Entraremos em contato em até 24h.
                </p>
                <Button variant="outlineNeon" onClick={() => setSuccess(false)}>
                  Nova matrícula
                </Button>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <Label htmlFor="name">Nome completo</Label>
                  <Input id="name" placeholder="Seu nome" {...register("name")} className="mt-2" />
                  {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">E-mail</Label>
                    <Input id="email" type="email" placeholder="voce@email.com" {...register("email")} className="mt-2" />
                    {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input id="phone" placeholder="(11) 99999-9999" {...register("phone")} className="mt-2" />
                    {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="plan">Plano</Label>
                  <Select value={plan} onValueChange={(v) => setValue("plan", v as FormData["plan"], { shouldValidate: true })}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Selecione um plano" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="start">Start — R$ 89/mês</SelectItem>
                      <SelectItem value="pro">Pro — R$ 149/mês</SelectItem>
                      <SelectItem value="elite">Elite — R$ 249/mês</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.plan && <p className="text-destructive text-xs mt-1">{errors.plan.message}</p>}
                </div>

                <div>
                  <Label htmlFor="goal">Seu objetivo (opcional)</Label>
                  <Input id="goal" placeholder="Hipertrofia, emagrecimento, condicionamento..." {...register("goal")} className="mt-2" />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Confirmar matrícula"}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Ao se matricular você concorda com nossos termos de uso.
                </p>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};
