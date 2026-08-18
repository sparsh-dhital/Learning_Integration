import { cn } from "../lib/utils";

export default function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 100,
}) {
  return (
    <p
      style={{
        "--shiny-width": `${shimmerWidth}px`,
      }}
      className={cn(
        "mx-auto max-w-md text-slate-400/80 dark:text-slate-500/80",
        // Shine effect
        "animate-shiny-text bg-clip-text bg-no-repeat bg-position-[0_0] bg-size-[var(--shiny-width)_100%] [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite]",
        // Shine gradient
        "bg-linear-to-r from-transparent via-slate-800 to-transparent dark:via-white",
        className,
      )}
    >
      {children}
    </p>
  );
}
