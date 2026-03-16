import { TopBanner } from "@/components/TopBanner";
import { HeroSection } from "@/components/HeroSection";
import { UrgencySection } from "@/components/UrgencySection";
import { VarietiesSection } from "@/components/VarietiesSection";
import { QualitySection } from "@/components/QualitySection";
import { TargetAudienceSection } from "@/components/TargetAudienceSection";
import { OrderProcessSection } from "@/components/OrderProcessSection";
import { FinalCTA } from "@/components/FinalCTA";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-black">
      <TopBanner />
      <HeroSection />
      <UrgencySection />
      <VarietiesSection />
      <QualitySection />
      <TargetAudienceSection />
      <OrderProcessSection />
      <FinalCTA />
      
      <WhatsAppFloat />
      
      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} Déstockage CBD Pro. Résiervé aux professionnels. -18 ans interdits.</p>
      </footer>
    </main>
  );
}
