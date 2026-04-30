import GHLBenefits from "@/components/ghl/GHLBenefits";
import GHLCTA from "@/components/ghl/GHLCTA";
import GHLFeatures from "@/components/ghl/GHLFeatures";
import GHLFooter from "@/components/ghl/GHLFooter";
import GHLHero from "@/components/ghl/GHLHero";
import GHLLogos from "@/components/ghl/GHLLogos";
import GHLNavbar from "@/components/ghl/GHLNavbar";
import GHLPricing from "@/components/ghl/GHLPricing";
import GHLStats from "@/components/ghl/GHLStats";
import GHLTestimonials from "@/components/ghl/GHLTestimonials";

export default function GHL() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <GHLNavbar />
      <GHLHero />
      <GHLStats />
      <GHLLogos />
      <GHLFeatures />
      <GHLBenefits />
      <GHLTestimonials />
      <GHLPricing />
      <GHLCTA />
      <GHLFooter />
    </div>
  );
}
