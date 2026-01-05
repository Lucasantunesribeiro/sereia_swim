import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Droplets, ShowerHead, Dumbbell, ThermometerSun, Car, Accessibility, Shield, Users } from "lucide-react";
import { SITE_CONFIG, WHATSAPP_BASE_URL, DEFAULT_MESSAGE, POOL_FEATURES } from "@/lib/constants";
import heroPool from "@/assets/hero-pool.jpg";
import fitnessRoom from "@/assets/fitness-room.jpg";
import kidsSwimming from "@/assets/kids-swimming.jpg";
import hydroClass from "@/assets/hydro-class.jpg";

const structureItems = [
  {
    image: heroPool,
    title: "Piscina Aquecida",
    description: "Piscina semiolímpica aquecida entre 29°C e 31°C durante todo o ano. Sistema de tratamento com ozônio e cloro para máxima segurança e conforto.",
    features: ["25m x 12,5m", "1,20m a 1,80m de profundidade", "Temperatura controlada", "Acessibilidade"],
  },
  {
    image: kidsSwimming,
    title: "Área Infantil",
    description: "Espaço dedicado para as crianças com profundidade adequada e temperatura ainda mais agradável para os pequenos.",
    features: ["Piscina infantil", "Brinquedos aquáticos", "Área segura", "Professores especializados"],
  },
  {
    image: hydroClass,
    title: "Espaço Hidro",
    description: "Área ideal para hidroginástica com profundidade que permite apoio seguro dos pés e equipamentos para exercícios aquáticos.",
    features: ["Equipamentos próprios", "Som ambiente", "Iluminação adequada", "Turmas reduzidas"],
  },
  {
    image: fitnessRoom,
    title: "Sala Fitness",
    description: "Sala de musculação e treinamento funcional equipada com aparelhos modernos e seguros para seu treino completo.",
    features: ["Esteiras e bicicletas", "Musculação", "Área funcional", "Profissional presente"],
  },
];

const amenities = [
  { icon: Droplets, label: "Piscina aquecida" },
  { icon: ThermometerSun, label: "Água tratada com ozônio" },
  { icon: ShowerHead, label: "Vestiários completos" },
  { icon: Dumbbell, label: "Sala de fitness" },
  { icon: Car, label: "Estacionamento gratuito" },
  { icon: Accessibility, label: "Acessibilidade" },
  { icon: Shield, label: "Segurança 24h" },
  { icon: Users, label: "Recepção acolhedora" },
];

const Estrutura = () => {
  const whatsappUrl = `${WHATSAPP_BASE_URL}${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-accent/50 to-background py-16">
        <div className="container text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
            Nossa Estrutura
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Conheça nosso espaço pensado para o conforto e bem-estar de toda a família.
          </p>
        </div>
      </section>

      {/* Amenities */}
      <section className="border-b border-border bg-card py-8">
        <div className="container">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {amenities.map((amenity) => (
              <div
                key={amenity.label}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <amenity.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground">{amenity.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structure Items */}
      <section className="py-16">
        <div className="container space-y-12">
          {structureItems.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <Card key={item.title} className="overflow-hidden">
                <div className="grid gap-0 md:grid-cols-2">
                  {/* Image */}
                  <div className={`${isEven ? "" : "md:order-2"}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-64 w-full object-cover md:h-full md:min-h-[300px]"
                    />
                  </div>

                  {/* Content */}
                  <CardContent className="flex flex-col justify-center p-8">
                    <h2 className="mb-4 text-2xl font-bold text-foreground">
                      {item.title}
                    </h2>
                    <p className="mb-6 text-muted-foreground">
                      {item.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-2">
                      {item.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="container text-center">
          <h2 className="mb-4 text-2xl font-bold text-primary-foreground sm:text-3xl">
            Quer conhecer pessoalmente?
          </h2>
          <p className="mb-8 text-primary-foreground/90">
            Agende uma visita e venha conhecer toda nossa estrutura.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-5 w-5" />
              Agendar visita
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Estrutura;
