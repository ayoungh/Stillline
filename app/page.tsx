import { AppFilter } from "@/components/app-filter";
import { Faq } from "@/components/faq";
import { FeaturesSection } from "@/components/features-section";
import { HeroSection } from "@/components/hero-section";
import { Pricing } from "@/components/pricing";
import { ScrollReveals } from "@/components/scroll-reveals";
import { SiteFooter } from "@/components/site-footer";
import { StoryRail } from "@/components/story-rail";
import { WorkflowSection } from "@/components/workflow-section";
import { siteContent } from "@/content/site";

export default function Home() {
  return (
    <>
      <ScrollReveals />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <HeroSection
        hero={siteContent.hero}
        navigation={siteContent.navigation}
      />
      <main id="main-content">
        <WorkflowSection
          workflow={siteContent.workflow}
          sceneImage={siteContent.hero.desktopImage}
        />
        <AppFilter
          apps={siteContent.apps}
          sceneImage={siteContent.hero.desktopImage}
        />
        <FeaturesSection
          features={siteContent.features}
          comparison={siteContent.comparison}
          sceneImage={siteContent.hero.desktopImage}
        />
        <section
          className="section stories-section"
          aria-labelledby="stories-title"
        >
          <div className="section-heading">
            <h2 id="stories-title">Quieter days, in their own words.</h2>
            <p>Fictional people. Sample routines. Replace before launch.</p>
          </div>
          <StoryRail stories={siteContent.testimonials} />
        </section>
        <Pricing plans={siteContent.plans} />
        <Faq items={siteContent.faqs} />
      </main>
      <SiteFooter footer={siteContent.footer} />
    </>
  );
}
