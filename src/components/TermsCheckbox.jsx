"use client";

export default function TermsCheckbox({ checked, onChange, onOpenTerms, error }) {
  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3 group cursor-pointer" onClick={() => onChange(!checked)}>
        <div className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
          checked 
            ? "bg-accent border-accent shadow-[0_0_10px_rgba(234,179,8,0.3)]" 
            : "border-card-border bg-background group-hover:border-primary"
        }`}>
          {checked && (
            <svg className="w-3.5 h-3.5 text-black fill-current" viewBox="0 0 20 20">
              <path d="M0 11l2-2 5 5L18 3l2 2L7 18z" />
            </svg>
          )}
        </div>
        <p className="text-xs text-muted leading-relaxed select-none">
          I have read and agree to the{" "}
          <span 
            onClick={(e) => {
              e.stopPropagation();
              onOpenTerms();
            }}
            className="text-primary hover:text-accent font-medium cursor-pointer underline transition-colors"
          >
            Terms of Service & Privacy Policy
          </span>
        </p>
      </div>
      {error && (
        <p className="text-[10px] text-red-500 font-medium animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
}
