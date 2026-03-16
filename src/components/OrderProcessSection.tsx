import { motion } from "framer-motion";
import { MessageCircle, FileText, PackageCheck } from "lucide-react";

export function OrderProcessSection() {
  const steps = [
    {
      num: "01",
      icon: MessageCircle,
      title: "Contact via WhatsApp",
      desc: "Discutez de vos besoins, variétés et volumes souhaités."
    },
    {
      num: "02",
      icon: FileText,
      title: "Devis Personnalisé",
      desc: "Réception rapide d'une offre tarifaire imbattable."
    },
    {
      num: "03",
      icon: PackageCheck,
      title: "Expédition Rapide",
      desc: "Colis discret, sécurisé et expédié sous 24/48h en France."
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold">Processus de Commande</h2>
          <p className="text-xl text-primary font-medium">Commande minimum : 1kg</p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="w-20 h-20 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.2)] mb-6 relative">
                  <step.icon className="w-8 h-8 text-primary" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-black font-bold flex items-center justify-center text-sm border-2 border-card">
                    {step.num}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
