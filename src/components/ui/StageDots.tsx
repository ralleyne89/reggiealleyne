import { cn } from "@/lib/utils";

/**
 * Position indicator for a pinned screen stage: one dot per screen, the
 * active one stretched. Replaces "02 / 04" counters.
 */
const StageDots = ({
  count,
  active,
  className,
}: {
  count: number;
  active: number;
  className?: string;
}) => (
  <div className={cn("stage-dots", className)} aria-hidden="true">
    {Array.from({ length: count }, (_, index) => (
      <span key={index} className={index === active ? "is-active" : undefined} />
    ))}
  </div>
);

export default StageDots;
