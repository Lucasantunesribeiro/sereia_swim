import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Check } from "lucide-react";
import { MODALITIES } from "@/lib/content";
import { SITE_CONFIG, WHATSAPP_BASE_URL } from "@/lib/constants";

const Aulas = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-accent/50 to-background py-16">
        <div className="container text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
            Nossas Aulas
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Modalidades para todas as idades e objetivos. Do bebê ao idoso, 
            do iniciante ao atleta.
          </p>
        </div>
      </section>

      {/* Modalities */}
      <section className="py-16">
        <div className="container space-y-16">
          {MODALITIES.map((modality, index) => {
            const whatsappMessage = `Olá! Gostaria de agendar uma aula experimental de ${modality.title}.`;
            const whatsappUrl = `${WHATSAPP_BASE_URL}${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
            const isEven = index % 2 === 0;

            return (
              <Card key={modality.id} className="overflow-hidden">
                <div
                  className={`grid gap-0 md:grid-cols-2 ${
                    isEven ? "" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Image */}
                  <div className={`${isEven ? "" : "md:order-2"}`}>
                    <img
                      src={modality.image}
                      alt={modality.title}
                      className="h-64 w-full object-cover md:h-full"
                    />
                  </div>

                  {/* Content */}
                  <CardContent className="flex flex-col justify-center p-8">
                    <h2 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">
                      {modality.title}
                    </h2>
                    <p className="mb-6 text-muted-foreground">
                      {modality.description}
                    </p>

                    {/* Age Groups */}
                    <div className="mb-6">
                      <h3 className="mb-2 text-sm font-semibold text-foreground">
                        Turmas por idade:
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {modality.ageGroups.map((age) => (
                          <Badge key={age} variant="secondary">
                            {age}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="mb-6">
                      <h3 className="mb-2 text-sm font-semibold text-foreground">
                        Benefícios:
                      </h3>
                      <ul className="grid grid-cols-2 gap-2">
                        {modality.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <Check className="h-4 w-4 text-primary" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <Button asChild className="w-fit">
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <Phone className="mr-2 h-4 w-4" />
                        Agendar aula experimental
                      </a>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default Aulas;
