import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "light";

const styles: Record<Variant, string> = {
  solid: "bg-ink text-paper border-ink hover:bg-charcoal",
  outline: "bg-transparent text-ink border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink border-paper hover:bg-white",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "solid", external, className = "" }: Props) {
  const cls = `label inline-flex h-12 items-center justify-center border px-8 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
