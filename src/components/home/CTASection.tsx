import { Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, WHATSAPP_BASE_URL, DEFAULT_MESSAGE } from "@/lib/constants";

export function CTASection() {
  const whatsappUrl = `${WHATSAPP_BASE_URL}${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <section className="bg-primary py-16">
      <div className="container text-center">
        <h2 className="mb-3 text-2xl font-bold text-primary-foreground sm:text-3xl">
          Quer conhecer nossa estrutura?
        </h2>
        <p className="mx-auto mb-6 max-w-lg text-primary-foreground/90">
          Agende uma visita ou sua aula experimental gratuita. 
          Estamos te esperando!
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" variant="secondary" asChild className="gap-2">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Phone className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </Button>

          <Button
            size="lg"
            variant="ghost"
            asChild
            className="gap-2 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(
                `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.city}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="h-5 w-5" />
              Como chegar
            </a>
          </Button>
        </div>

        <p className="mt-6 text-sm text-primary-foreground/70">
          {SITE_CONFIG.address.street}, {SITE_CONFIG.address.neighborhood} — {SITE_CONFIG.address.city}
        </p>
      </div>
    </section>
  );
}
