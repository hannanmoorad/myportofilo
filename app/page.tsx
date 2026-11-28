import { Container } from "@/components/Layout";
import { JsonLd, getProfilePageSchema } from "@/utils/seo";
import {
  HeroSection,
  AboutSection,
  FeaturedProjectsSection,
  ExperienceSection,
  ServicesSection,
  ContactSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Container>
        <HeroSection />
        <hr className="border-t border-border" role="separator" />
        <AboutSection />
        <hr className="border-t border-border" role="separator" />
        <ServicesSection />
        <hr className="border-t border-border" role="separator" />
        <FeaturedProjectsSection />
        <hr className="border-t border-border" role="separator" />
        <ExperienceSection />
        <hr className="border-t border-border" role="separator" />
        <ContactSection />
      </Container>
      <JsonLd data={getProfilePageSchema()} />
    </>
  );
}
