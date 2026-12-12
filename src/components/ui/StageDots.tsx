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
  <div className={cn("stage-dots", className)}>
    <span className="sr-only">
      Screen {active + 1} of {count}
    </span>
    {Array.from({ length: count }, (_, index) => (
      <span
        key={index}
        aria-hidden="true"
        className={index === active ? "stage-dots__dot is-active" : "stage-dots__dot"}
      />
    ))}
  </div>
);

export default StageDots;
