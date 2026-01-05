import { Check, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { PLANS } from "@/lib/content";
import { SITE_CONFIG, WHATSAPP_BASE_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PlansSection() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="mb-10">
          <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">
            Planos e valores
          </h2>
          <p className="text-muted-foreground">
            Escolha o plano ideal para você. Aula experimental grátis.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-3">
          {PLANS.map((plan) => {
            const whatsappMessage = `Olá! Tenho interesse no plano ${plan.name}.`;
            const whatsappUrl = `${WHATSAPP_BASE_URL}${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

            return (
              <Card
                key={plan.id}
                className={cn(
                  "relative flex flex-col border",
                  plan.highlighted && "border-primary ring-1 ring-primary"
                )}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-4 rounded bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                    Popular
                  </div>
                )}

                <CardHeader className="pb-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {plan.name}
                  </h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-foreground">
                      R${plan.price}
                    </span>
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 pt-2">
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-2">
                  <Button
                    className="w-full gap-2"
                    variant={plan.highlighted ? "default" : "outline"}
                    asChild
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <Phone className="h-4 w-4" />
                      Quero esse
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
