import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Phone, Clock, Info } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SCHEDULE } from "@/lib/content";
import { SITE_CONFIG, WHATSAPP_BASE_URL, DEFAULT_MESSAGE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const getClassColor = (className: string) => {
  if (className === "-") return "text-muted-foreground";
  if (className.includes("Infantil")) return "bg-accent text-accent-foreground";
  if (className.includes("Adulto")) return "bg-primary/10 text-primary";
  if (className.includes("Hidro")) return "bg-secondary/20 text-secondary-foreground";
  if (className.includes("Livre")) return "bg-muted text-muted-foreground";
  return "";
};

const Horarios = () => {
  const whatsappUrl = `${WHATSAPP_BASE_URL}${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-accent/50 to-background py-16">
        <div className="container text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Clock className="h-4 w-4" />
            Grade de Horários
          </div>
          <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
            Horários das Aulas
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Confira nossa grade completa e escolha o melhor horário para você.
          </p>
        </div>
      </section>

      {/* Legend */}
      <section className="border-b border-border bg-card py-4">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded bg-accent" />
              <span>Natação Infantil</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded bg-primary/30" />
              <span>Natação Adulto</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded bg-secondary/30" />
              <span>Hidroginástica</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded bg-muted" />
              <span>Natação Livre</span>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Table - Desktop */}
      <section className="py-12">
        <div className="container">
          <div className="hidden overflow-hidden rounded-lg border border-border bg-card shadow-sm md:block">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-24 font-semibold">Horário</TableHead>
                  <TableHead className="font-semibold">Segunda</TableHead>
                  <TableHead className="font-semibold">Terça</TableHead>
                  <TableHead className="font-semibold">Quarta</TableHead>
                  <TableHead className="font-semibold">Quinta</TableHead>
                  <TableHead className="font-semibold">Sexta</TableHead>
                  <TableHead className="font-semibold">Sábado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SCHEDULE.map((row) => (
                  <TableRow key={row.time}>
                    <TableCell className="font-medium">{row.time}</TableCell>
                    <TableCell>
                      <span className={cn("inline-block rounded px-2 py-1 text-xs font-medium", getClassColor(row.monday))}>
                        {row.monday}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={cn("inline-block rounded px-2 py-1 text-xs font-medium", getClassColor(row.tuesday))}>
                        {row.tuesday}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={cn("inline-block rounded px-2 py-1 text-xs font-medium", getClassColor(row.wednesday))}>
                        {row.wednesday}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={cn("inline-block rounded px-2 py-1 text-xs font-medium", getClassColor(row.thursday))}>
                        {row.thursday}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={cn("inline-block rounded px-2 py-1 text-xs font-medium", getClassColor(row.friday))}>
                        {row.friday}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={cn("inline-block rounded px-2 py-1 text-xs font-medium", getClassColor(row.saturday))}>
                        {row.saturday}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Schedule Cards - Mobile */}
          <div className="space-y-3 md:hidden">
            {SCHEDULE.map((row) => (
              <div
                key={row.time}
                className="rounded-lg border border-border bg-card p-4"
              >
                <div className="mb-3 flex items-center gap-2 font-semibold text-primary">
                  <Clock className="h-4 w-4" />
                  {row.time}
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Seg: </span>
                    <span className={cn("font-medium", row.monday === "-" && "text-muted-foreground")}>{row.monday}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Ter: </span>
                    <span className={cn("font-medium", row.tuesday === "-" && "text-muted-foreground")}>{row.tuesday}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Qua: </span>
                    <span className={cn("font-medium", row.wednesday === "-" && "text-muted-foreground")}>{row.wednesday}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Qui: </span>
                    <span className={cn("font-medium", row.thursday === "-" && "text-muted-foreground")}>{row.thursday}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Sex: </span>
                    <span className={cn("font-medium", row.friday === "-" && "text-muted-foreground")}>{row.friday}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Sáb: </span>
                    <span className={cn("font-medium", row.saturday === "-" && "text-muted-foreground")}>{row.saturday}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-8 rounded-lg border border-border bg-accent/50 p-4">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Informações importantes:</p>
                <ul className="mt-2 list-inside list-disc space-y-1">
                  <li>Horários sujeitos a alteração. Confirme disponibilidade pelo WhatsApp.</li>
                  <li>Sala de fitness disponível em todos os horários de funcionamento.</li>
                  <li>Natação livre disponível para alunos do plano Premium.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Button size="lg" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                Agendar aula experimental
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Horarios;
