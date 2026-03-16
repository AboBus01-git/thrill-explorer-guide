import { motion } from "framer-motion";

interface ExtremityBarProps {
  level: number;
  animate?: boolean;
}

const ExtremityBar = ({ level, animate = true }: ExtremityBarProps) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className={`h-5 w-3 rounded-sm ${i < level ? "bg-primary" : "bg-muted"}`}
            initial={animate ? { scaleY: 0 } : false}
            whileInView={animate ? { scaleY: 1 } : undefined}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.03,
              duration: 0.2,
              ease: [0.2, 0, 0, 1],
            }}
          />
        ))}
      </div>
      <span className="font-mono text-sm tabular text-primary">{level}/10</span>
    </div>
  );
};

export default ExtremityBar;
