import { Zap } from "lucide-react";

export function TopBanner() {
  return (
    <div className="w-full bg-primary text-primary-foreground font-semibold text-sm md:text-base py-2.5 px-4 fixed top-0 z-50 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.5)]">
      <Zap className="w-4 h-4 fill-current animate-pulse" />
      <span className="tracking-wide">
        Opération exceptionnelle – Stock professionnel en liquidation
      </span>
      <Zap className="w-4 h-4 fill-current animate-pulse hidden sm:block" />
    </div>
  );
}
