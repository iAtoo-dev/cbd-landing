import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GlowingButton } from "./GlowingButton";
import { getWhatsAppLink } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowY = useTransform(scrollYProgress, [0, 1], ["40%", "-20%"]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.7, 1.3]);

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Static top gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 pointer-events-none" />

      {/* Parallax glow that rises as user scrolls in */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-primary/20 blur-[150px] pointer-events-none"
        style={{ y: glowY, scale: glowScale }}
      />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <h2 className="text-5xl md:text-7xl font-black text-white text-glow">
            Tout le stock <br />
            <span className="text-primary">doit disparaître</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground">
            Opération de déstockage exceptionnelle.{" "}
            <strong className="text-white">Quantités limitées.</strong> Premier
            arrivé, premier servi.
          </p>

          <div className="pt-8">
            <GlowingButton
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              size="xl"
              className="w-full sm:w-auto"
            >
              <MessageCircle className="w-7 h-7 mr-3" />
              Demander mon devis sur WhatsApp
            </GlowingButton>
            <p className="mt-6 text-sm text-muted-foreground/80 font-medium tracking-wide">
              RÉPONSE RAPIDE • ACHETEURS SÉRIEUX UNIQUEMENT
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
