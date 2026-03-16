import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sun, Shield, Settings, MapPin } from "lucide-react";

export function QualitySection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowY = useTransform(scrollYProgress, [0, 1], ["-25%", "25%"]);
  const glowX = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const features = [
    {
      icon: Sun,
      title: "Développement optimal des terpènes",
      desc: "Un arôme puissant et complexe grâce à un apport lumineux parfaitement dosé.",
    },
    {
      icon: Shield,
      title: "Fleurs denses et résineuses",
      desc: "Un aspect visuel haut de gamme qui séduira immédiatement vos clients finaux.",
    },
    {
      icon: Settings,
      title: "Culture maîtrisée",
      desc: "Contrôle strict du climat, de la nutrition et de l'humidité en serre.",
    },
    {
      icon: MapPin,
      title: "Terroir du Sud-Ouest",
      desc: "Une production 100% française bénéficiant d'un savoir-faire agricole reconnu.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 relative overflow-hidden bg-black/40 border-y border-white/5"
    >
      {/* Parallax glow blob */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: glowY, x: glowX }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/6 blur-[130px] rounded-[100%]" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3 space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold">La Qualité Avant Tout</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              La culture sous serre permet un contrôle optimal du climat, de la
              nutrition et du cycle de la plante.
              <br />
              <br />
              Le résultat ? Des fleurs d'une qualité constante, sans graines,
              sans branches inutiles.
            </p>
          </motion.div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="glass-panel p-8 rounded-2xl border-white/5 hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 text-primary border border-primary/30">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
