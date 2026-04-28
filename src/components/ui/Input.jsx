import { cn } from "@/lib/utils"

export function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-2xl border border-card-border bg-card px-4 py-2 text-sm text-foreground transition-all duration-300",
        "file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "placeholder:text-muted",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:border-accent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}
