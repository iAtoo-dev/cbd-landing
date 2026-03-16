import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GlowingButton } from "./GlowingButton";
import { getWhatsAppLink } from "@/lib/utils";
import { ShieldCheck, Leaf, Factory, Package, Timer, MessageCircle } from "lucide-react";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "65%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center pt-20 pb-12 overflow-hidden"
    >
      {/* Parallax background image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY, scale: bgScale }}
      >
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Dark cannabis background"
          className="w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
      </motion.div>

      {/* Static gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/40 via-background/80 to-background pointer-events-none" />

      {/* Parallax glow — moves faster than content for depth */}
      <motion.div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ y: glowY }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.18)_0%,transparent_60%)]" />
      </motion.div>

      {/* Content — drifts upward slower than bg */}
      <motion.div
        className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="flex flex-col items-center text-center space-y-8">

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-primary/30 text-primary font-medium text-sm md:text-base"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            18 lots disponibles aujourd'hui
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] text-glow">
              Stock CBD Français <br />
              <span className="text-primary">à Prix Cassés</span>
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-6">
              Fleurs premium cultivées en serre dans le Sud-Ouest de la France.
              Opération exceptionnelle de déstockage réservée aux{" "}
              <span className="text-white font-medium">professionnels</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full max-w-4xl mt-8"
          >
            {[
              { icon: ShieldCheck, text: "Production 100% française" },
              { icon: Factory, text: "Culture serre contrôlée" },
              { icon: Leaf, text: "Qualité premium garantie" },
              { icon: Package, text: "Commande minimum : 1kg" },
              { icon: Timer, text: "Expédition sous 24/48h" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 glass-panel px-4 py-3 rounded-xl border-white/5"
              >
                <item.icon className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm md:text-base font-medium text-foreground/90">
                  {item.text}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="pt-8"
          >
            <GlowingButton
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              size="xl"
            >
              <MessageCircle className="w-6 h-6 mr-2" />
              Demander un devis sur WhatsApp
            </GlowingButton>
            <p className="text-muted-foreground text-sm mt-4">
              Réponse en quelques minutes. Acheteurs sérieux uniquement.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator — fades out with content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground z-10"
      >
        <span className="text-xs uppercase tracking-widest font-semibold">
          Découvrir les variétés
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
}
