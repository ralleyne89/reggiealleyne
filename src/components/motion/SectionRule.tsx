import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import MarkIcon from "@/components/ui/MarkIcon";
import { cn } from "@/lib/utils";
import { DUR, EASE } from "@/lib/motion";

type SectionRuleProps = {
  /** Icon that marks the section (numerals are reserved for real sequences). */
  icon: LucideIcon;
  label: string;
  className?: string;
};

/**
 * Editorial section divider: icon + eyebrow label + expanding rule.
 */
const SectionRule = ({ icon, label, className }: SectionRuleProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={cn("flex items-baseline gap-4", className)}>
      <MarkIcon icon={icon} size={15} className="self-center text-primary" />
      <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-text-muted">
        {label}
      </span>
      <motion.span
        aria-hidden="true"
        className="h-px flex-1 origin-left self-center bg-border"
        initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.9 }}
        transition={{ duration: DUR.slow, ease: EASE.out }}
      />
    </div>
  );
};

export default SectionRule;
