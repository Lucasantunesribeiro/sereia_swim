import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SCHEDULE } from "@/lib/content";
import { cn } from "@/lib/utils";

const getClassColor = (className: string) => {
  if (className.includes("Infantil")) return "bg-accent text-accent-foreground";
  if (className.includes("Adulto")) return "bg-primary/10 text-primary";
  if (className.includes("Hidro")) return "bg-secondary/20 text-secondary";
  if (className.includes("Livre")) return "bg-muted text-muted-foreground";
  return "";
};

export function ScheduleSection() {
  // Show only a subset for preview
  const previewSchedule = SCHEDULE.slice(0, 5);

  return (
    <section className="bg-accent/30 py-20">
      <div className="container">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Clock className="h-4 w-4" />
            Horários
          </div>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Grade de Horários
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Aulas de manhã, tarde e noite para você encaixar na sua rotina.
          </p>
        </div>

        {/* Schedule Table - Desktop */}
        <div className="hidden overflow-hidden rounded-lg border border-border bg-card shadow-sm md:block">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Horário</TableHead>
                <TableHead className="font-semibold">Segunda</TableHead>
                <TableHead className="font-semibold">Terça</TableHead>
                <TableHead className="font-semibold">Quarta</TableHead>
                <TableHead className="font-semibold">Quinta</TableHead>
                <TableHead className="font-semibold">Sexta</TableHead>
                <TableHead className="font-semibold">Sábado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {previewSchedule.map((row) => (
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
          {previewSchedule.map((row) => (
            <div
              key={row.time}
              className="rounded-lg border border-border bg-card p-4"
            >
              <div className="mb-2 font-semibold text-primary">{row.time}</div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Seg: </span>
                  <span className="font-medium">{row.monday}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Ter: </span>
                  <span className="font-medium">{row.tuesday}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Qua: </span>
                  <span className="font-medium">{row.wednesday}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Qui: </span>
                  <span className="font-medium">{row.thursday}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Sex: </span>
                  <span className="font-medium">{row.friday}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Sáb: </span>
                  <span className="font-medium">{row.saturday}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button variant="outline" asChild>
            <Link to="/horarios">
              Ver grade completa
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
