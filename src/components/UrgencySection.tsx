import { motion } from "framer-motion";
import { AlertOctagon } from "lucide-react";

export function UrgencySection() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto glass-panel p-8 md:p-12 rounded-3xl border-primary/20 relative overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center shrink-0 box-glow border border-primary/30">
              <AlertOctagon className="w-10 h-10 text-primary" />
            </div>
            
            <div className="flex-1 space-y-4 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Opportunité exceptionnelle pour revendeurs
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Suite à une surproduction, un stock important de fleurs CBD doit être écoulé rapidement. Nous proposons donc une <strong className="text-white">opération semi-grossiste avec des conditions tarifaires très avantageuses</strong> pour les professionnels du secteur.
              </p>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider bg-primary/10 px-4 py-2 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Stock en liquidation - Limité
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
