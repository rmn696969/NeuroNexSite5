import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { BusinessValueSection } from "@/components/story-section/business-value-section";
import { TransformationFlowSection } from "@/components/transformation-flow/transformation-flow-section";
import { SolutionsSection } from "@/components/solutions-section";
import { CaseStudiesSection } from "@/components/case-studies-section";
import { LongTermValueSection } from "@/components/long-term-value-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { BenefitsSection } from "@/components/benefits-section";
import { InfrastructureSection } from "@/components/infrastructure-section";
import { BusinessScenariosSection } from "@/components/business-scenarios-section";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { BackToTopButton } from "@/components/back-to-top-button";
import { ContactSection } from "@/components/contact-section";
import { FaqSection } from "@/components/faq-section";
import { AICommandCenterSection } from "@/components/ai-command-center-section";
import { SkipToContent } from "@/components/ui/skip-to-content";
import { PageTransition } from "@/components/ui/page-transition";

export default function Home() {
  return (
    <>
      <SkipToContent />
      <main
        id="main-content"
        className="min-h-screen bg-transparent text-slate-50"
      >
        <PageTransition>
          <ScrollProgress />
          <Header />
          <HeroSection />
          <BusinessValueSection />
          <TransformationFlowSection />
          <BusinessScenariosSection />
          <InfrastructureSection />
          <SolutionsSection />
          <CaseStudiesSection />
          <LongTermValueSection />
          <AICommandCenterSection />
          <FinalCtaSection />
          <BenefitsSection />
          <FaqSection />
          <ContactSection />
          <Footer />
          <BackToTopButton />
        </PageTransition>
      </main>
    </>
  );
}
