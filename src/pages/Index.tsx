import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ModalitiesSection } from "@/components/home/ModalitiesSection";
import { ScheduleSection } from "@/components/home/ScheduleSection";
import { StructureSection } from "@/components/home/StructureSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { PlansSection } from "@/components/home/PlansSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";
import { SITE_CONFIG } from "@/lib/constants";

const Index = () => {
  return (
    <Layout>
      {/* SEO - JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SportsActivityLocation",
            name: SITE_CONFIG.name,
            description: SITE_CONFIG.description,
            address: {
              "@type": "PostalAddress",
              streetAddress: SITE_CONFIG.address.street,
              addressLocality: SITE_CONFIG.address.city,
              addressRegion: SITE_CONFIG.address.state,
              postalCode: SITE_CONFIG.address.zip,
              addressCountry: "BR",
            },
            telephone: SITE_CONFIG.phone,
            email: SITE_CONFIG.email,
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "06:00",
                closes: "21:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Saturday",
                opens: "08:00",
                closes: "14:00",
              },
            ],
            sameAs: [SITE_CONFIG.social.instagram, SITE_CONFIG.social.facebook],
          }),
        }}
      />

      <HeroSection />
      <ModalitiesSection />
      <ScheduleSection />
      <StructureSection />
      <TestimonialsSection />
      <PlansSection />
      <FAQSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
