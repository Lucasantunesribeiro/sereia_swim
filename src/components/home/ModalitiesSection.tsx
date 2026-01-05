import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MODALITIES } from "@/lib/content";

export function ModalitiesSection() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="mb-10">
          <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">
            O que oferecemos
          </h2>
          <p className="text-muted-foreground">
            Atividades para todas as idades, do bebê ao adulto.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MODALITIES.map((modality) => (
            <Card
              key={modality.id}
              className="group overflow-hidden border-0 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={modality.image}
                  alt={modality.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="mb-1 font-semibold text-foreground">
                  {modality.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {modality.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8">
          <Button variant="ghost" asChild className="gap-2 text-primary">
            <Link to="/aulas">
              Ver detalhes das aulas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
