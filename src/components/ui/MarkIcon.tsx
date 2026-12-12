import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A small decorative icon that marks a heading or list item. Used in place
 * of "01 / 02" numerals: numbers are kept only for real sequences (journey
 * steps, process steps), where the order means something.
 */
const MarkIcon = ({
  icon: Icon,
  size = 14,
  className,
}: {
  icon: LucideIcon;
  size?: number;
  className?: string;
}) => (
  <span className={cn("mark-icon", className)} aria-hidden="true">
    <Icon size={size} strokeWidth={1.75} />
  </span>
);

export default MarkIcon;
