import { motion } from "framer-motion";
import { Gem } from "lucide-react";

interface FloatingGemstoneProps {
  className?: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  delay?: number;
}

export function FloatingGemstone({ 
  className = "", 
  color = "text-emerald-400", 
  size = "md",
  delay = 0 
}: FloatingGemstoneProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8", 
    lg: "w-12 h-12"
  };

  return (
    <motion.div
      className={`absolute ${className} opacity-20 pointer-events-none`}
      animate={{
        y: [0, -10, 0],
        rotate: [0, 360],
      }}
      transition={{
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay,
        },
        rotate: {
          duration: 8,
          repeat: Infinity,
          ease: "linear",
          delay: delay,
        },
      }}
    >
      <Gem className={`${sizeClasses[size]} ${color}`} />
    </motion.div>
  );
}
