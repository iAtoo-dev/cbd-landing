import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface GlowingButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  size?: "md" | "lg" | "xl";
  className?: string;
}

export function GlowingButton({ children, size = "lg", className, ...props }: GlowingButtonProps) {
  const sizeClasses = {
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl font-bold"
  };

  return (
    <motion.a
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative inline-flex items-center justify-center font-display rounded-2xl group overflow-hidden cursor-pointer",
        sizeClasses[size],
        "bg-primary text-primary-foreground",
        "shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_40px_rgba(34,197,94,0.6)]",
        "transition-all duration-300",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
      <span className="relative flex items-center gap-2">
        {children}
      </span>
    </motion.a>
  );
}
