import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { getWhatsAppLink } from "@/lib/utils";
import { Droplets, CheckCircle2, MessageCircle } from "lucide-react";

const VARIETIES = [
  {
    id: "amnesia",
    name: "Amnesia Lemon",
    aroma: "Citron, framboise, notes fruitées",
    desc: "Fleurs denses et très aromatiques cultivées sous serre avec maîtrise complète du cycle végétatif.",
    tags: ["Culture serre", "CBD Premium", "Production française"],
    img: "images/amnesia-lemon.png",
    color: "from-yellow-500/20 to-green-500/20",
  },
  {
    id: "mango",
    name: "Mango Kush",
    aroma: "Mangue, agrumes, fruits exotiques",
    desc: "Une variété très expressive avec un bouquet terpénique puissant, gourmand et sucré.",
    tags: ["Culture serre", "CBD Premium", "Production française"],
    img: "images/mango-kush.png",
    color: "from-orange-500/20 to-green-500/20",
  },
  {
    id: "gorilla",
    name: "Gorilla Blue",
    aroma: "Pin, violette, notes sucrées",
    desc: "Variété très résineuse et particulièrement productive avec une forte intensité aromatique.",
    tags: ["Culture serre", "CBD Premium", "Production française"],
    img: "images/gorilla-blue.png",
    color: "from-blue-500/20 to-green-500/20",
  },
];

function ParallaxCard({
  variety,
  idx,
}: {
  variety: (typeof VARIETIES)[0];
  idx: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: idx * 0.2, duration: 0.6 }}
      className="glass-panel rounded-3xl overflow-hidden group box-glow-hover transition-all duration-500 flex flex-col h-full"
    >
      {/* Image Header with parallax */}
      <div
        className={`relative h-64 w-full bg-gradient-to-br ${variety.color} overflow-hidden`}
      >
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
        <motion.img
          src={`${import.meta.env.BASE_URL}${variety.img}`}
          alt={variety.name}
          className="w-full h-[120%] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          style={{ y: imgY, top: "-10%" }}
        />

        <div className="absolute top-4 right-4 z-20 glass-panel px-3 py-1.5 rounded-full text-xs font-bold text-primary flex items-center gap-1.5 border-primary/30">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Stock Dispo
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col flex-1">
        <h3 className="text-3xl font-display font-bold text-white mb-2">
          {variety.name}
        </h3>

        <div className="flex items-center gap-2 text-primary mb-4 font-medium">
          <Droplets className="w-4 h-4" />
          <span>{variety.aroma}</span>
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed flex-1">
          {variety.desc}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {variety.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-white/70 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 px-6 rounded-xl bg-white/5 hover:bg-primary text-white hover:text-black font-semibold transition-all duration-300 flex items-center justify-center gap-2 border border-white/10 hover:border-primary group/btn"
        >
          <MessageCircle className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
          Demander un devis
        </a>
      </div>
    </motion.div>
  );
}

export function VarietiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const blobY = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);

  return (
    <section ref={sectionRef} className="py-24 relative z-10 overflow-hidden">
      {/* Parallax decorative blob */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        style={{ y: blobY }}
      >
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-green-900/10 blur-[100px] rounded-full" />
      </motion.div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Le Stock à Écouler</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trois génétiques premium cultivées avec soin. Aspect visuel
            impeccable, odeur prononcée, trim parfait.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {VARIETIES.map((variety, idx) => (
            <ParallaxCard key={variety.id} variety={variety} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
