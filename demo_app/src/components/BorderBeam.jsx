import { cn } from "../lib/utils";

export default function BorderBeam({
  className,
  duration = 8,
  borderWidth = 2,
  colorFrom = "#2dd4bf", // Tailwind teal-400
  colorTo = "#22d3ee", // Tailwind cyan-400
}) {
  return (
    <div
      style={{
        "--duration": duration,
        "--border-width": borderWidth,
        "--color-from": colorFrom,
        "--color-to": colorTo,
      }}
      className={cn("border-beam-wrapper z-50", className)}
    >
      <div className="border-beam-gradient" />
    </div>
  );
}