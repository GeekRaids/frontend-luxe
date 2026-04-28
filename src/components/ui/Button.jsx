import { cn } from "@/lib/utils"

export function Button({ className, variant = "primary", size = "md", children, ...props }) {
  const variants = {
    primary: "bg-accent hover:opacity-90 text-black shadow-lg",
    secondary: "bg-secondary border border-card-border hover:bg-card-border text-foreground",
    accent: "bg-accent hover:opacity-90 text-black shadow-lg",
    ghost: "hover:bg-secondary border border-transparent hover:border-card-border text-muted hover:text-foreground"
  }
  
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  }

  return (
    <button 
      className={cn(
        "inline-flex items-center justify-center rounded-2xl font-medium transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
