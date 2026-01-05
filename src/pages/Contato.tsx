import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, MessageCircle } from "lucide-react";
import { SITE_CONFIG, WHATSAPP_BASE_URL, DEFAULT_MESSAGE } from "@/lib/constants";

const Contato = () => {
  const whatsappUrl = `${WHATSAPP_BASE_URL}${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-accent/50 to-background py-16">
        <div className="container text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
            Entre em Contato
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Estamos prontos para tirar suas dúvidas e agendar sua aula experimental.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    {/* WhatsApp */}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-accent/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
                        <MessageCircle className="h-5 w-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">WhatsApp</div>
                        <div className="text-sm text-muted-foreground">
                          Resposta rápida, clique para conversar
                        </div>
                        <div className="mt-1 font-medium text-primary">
                          {SITE_CONFIG.phone}
                        </div>
                      </div>
                    </a>

                    {/* Phone */}
                    <div className="flex items-start gap-4 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Telefone</div>
                        <div className="text-sm text-muted-foreground">
                          {SITE_CONFIG.phone}
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">E-mail</div>
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="text-sm text-muted-foreground hover:text-primary"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-4 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Endereço</div>
                        <div className="text-sm text-muted-foreground">
                          {SITE_CONFIG.address.street}, {SITE_CONFIG.address.neighborhood}
                          <br />
                          {SITE_CONFIG.address.city} - {SITE_CONFIG.address.state}
                          <br />
                          CEP: {SITE_CONFIG.address.zip}
                        </div>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start gap-4 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Horário de Funcionamento</div>
                        <div className="text-sm text-muted-foreground">
                          <div>Segunda a Sexta: {SITE_CONFIG.hours.weekdays}</div>
                          <div>Sábado: {SITE_CONFIG.hours.saturday}</div>
                          <div>Domingo: {SITE_CONFIG.hours.sunday}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Social */}
                  <div className="mt-6 border-t border-border pt-6">
                    <div className="mb-3 text-sm font-semibold text-foreground">
                      Redes Sociais
                    </div>
                    <div className="flex gap-4">
                      <a
                        href={SITE_CONFIG.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label="Instagram"
                      >
                        <Instagram className="h-5 w-5" />
                      </a>
                      <a
                        href={SITE_CONFIG.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label="Facebook"
                      >
                        <Facebook className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold text-foreground">
                  Envie uma mensagem
                </h2>
                <p className="text-sm text-muted-foreground">
                  Preencha o formulário abaixo ou entre em contato pelo WhatsApp para resposta mais rápida.
                </p>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome</Label>
                      <Input id="name" placeholder="Seu nome completo" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone</Label>
                      <Input id="phone" placeholder="(21) 99999-9999" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input id="email" type="email" placeholder="seu@email.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Assunto</Label>
                    <Input id="subject" placeholder="Ex: Aula experimental" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea
                      id="message"
                      placeholder="Escreva sua mensagem aqui..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Enviar mensagem
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    Ou entre em contato diretamente pelo{" "}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary hover:underline"
                    >
                      WhatsApp
                    </a>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Map Placeholder */}
          <div className="mt-12">
            <div className="overflow-hidden rounded-lg border border-border">
              <div className="flex h-64 items-center justify-center bg-muted">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Mapa do Google Maps
                  </p>
                  <p className="text-xs text-muted-foreground">
                    (Substituir pelo embed do Google Maps real)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contato;
