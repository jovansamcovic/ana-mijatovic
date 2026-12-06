import type { AnchorHTMLAttributes } from "react";

type Variant = "dark" | "saffron" | "outline" | "outline-light";

const VARIANTS: Record<Variant, string> = {
  dark: "bg-forest text-ivory hover:bg-forest-700",
  saffron: "bg-saffron text-forest hover:bg-saffron-300",
  outline: "border border-forest text-forest hover:bg-forest hover:text-ivory",
  "outline-light": "border border-sage-400 text-ivory hover:bg-ivory hover:text-forest",
};

type PillLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
};

export function PillLink({ variant = "dark", className = "", ...props }: PillLinkProps) {
  return (
    <a
      className={[
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[17px]",
        "transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron",
        VARIANTS[variant],
        className,
      ].join(" ")}
      {...props}
    />
  );
}
