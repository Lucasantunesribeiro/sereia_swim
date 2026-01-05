import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, WHATSAPP_BASE_URL, DEFAULT_MESSAGE } from "@/lib/constants";
import heroImage from "@/assets/hero-pool.jpg";

export function HeroSection() {
  const whatsappUrl = `${WHATSAPP_BASE_URL}${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <section className="relative min-h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Piscina da Sereia Swim & Fitness"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative flex min-h-[85vh] flex-col justify-center py-16">
        <div className="max-w-xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-accent">
            Academia com piscina aquecida
          </p>
          
          <h1 className="mb-5 text-4xl font-bold leading-tight text-card sm:text-5xl lg:text-6xl">
            Aprenda a nadar.
            <br />
            <span className="text-accent">Mude de vida.</span>
          </h1>

          <p className="mb-8 text-lg text-card/90">
            Aulas de natação para crianças e adultos, hidroginástica e fitness. 
            Piscina aquecida o ano todo. Venha conhecer.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" asChild className="gap-2">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Phone className="h-5 w-5" />
                Agendar aula grátis
              </a>
            </Button>
            <span className="text-sm text-card/70">
              Primeira aula sem compromisso
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
