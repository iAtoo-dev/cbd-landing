import { motion } from "framer-motion";
import { Store, ShoppingBag, Truck, Beaker } from "lucide-react";

export function TargetAudienceSection() {
  const targets = [
    { icon: Store, title: "CBD Shops", desc: "Pour garnir vos vitrines de fleurs premium à forte marge." },
    { icon: ShoppingBag, title: "CBD Brands", desc: "La qualité française pour renforcer votre image de marque." },
    { icon: Truck, title: "Grossistes", desc: "Volumes importants disponibles pour redistribution." },
    { icon: Beaker, title: "Transformateurs", desc: "Huiles, cosmétiques, extraction et gummies." }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Idéal pour</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {targets.map((target, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:text-primary group-hover:border-primary/40 transition-all">
                <target.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{target.title}</h3>
              <p className="text-sm text-muted-foreground">{target.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
