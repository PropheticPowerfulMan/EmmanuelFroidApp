import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "urgent" | "secondary";
  className?: string;
};

export function Button({ children, href, variant = "primary", className }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition focus-visible:outline-cyan",
    variant === "primary" && "bg-cyan text-navy hover:bg-frost",
    variant === "urgent" && "bg-urgent text-white hover:bg-red-600",
    variant === "secondary" && "border border-white/20 text-white hover:bg-white/10",
    className
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}
