import { Link } from "react-router-dom";
import { ArrowRight, Droplets, ShowerHead, Dumbbell, ThermometerSun } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPool from "@/assets/hero-pool.jpg";
import fitnessRoom from "@/assets/fitness-room.jpg";

const features = [
  {
    icon: Droplets,
    title: "Piscina Aquecida",
    description: "29°C a 31°C o ano todo",
  },
  {
    icon: ThermometerSun,
    title: "Água Tratada",
    description: "Sistema de ozônio + cloro",
  },
  {
    icon: ShowerHead,
    title: "Vestiários Completos",
    description: "Duchas quentes e armários",
  },
  {
    icon: Dumbbell,
    title: "Sala Fitness",
    description: "Equipamentos modernos",
  },
];

export function StructureSection() {
  return (
    <section className="py-20">
      <div className="container">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Nossa Estrutura
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Ambiente pensado para o seu conforto e bem-estar. 
            Venha conhecer pessoalmente!
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Images */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-lg">
              <img
                src={heroPool}
                alt="Piscina aquecida"
                className="h-48 w-full object-cover sm:h-full"
              />
            </div>
            <div className="overflow-hidden rounded-lg">
              <img
                src={fitnessRoom}
                alt="Sala de fitness"
                className="h-48 w-full object-cover sm:h-full"
              />
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-col justify-center">
            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="outline" asChild>
                <Link to="/estrutura">
                  Conhecer toda a estrutura
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
