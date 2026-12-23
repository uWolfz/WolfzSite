import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "white" | "cyan" | "outline";

const cls: Record<Variant, string> = {
  white: "btn-base btn-white shadow-glow",
  cyan: "btn-base btn-cyan",
  outline: "btn-base btn-outline",
};

export function CTA({
  href,
  variant = "white",
  external = true,
  fullWidth = false,
  icon,
  children,
  ariaLabel,
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${cls[variant]} ${fullWidth ? "w-full" : ""}`}
    >
      {icon}
      {children}
    </a>
  );
}

export function WhatsAppCTA({
  href,
  variant = "white",
  fullWidth = false,
  children = "Chamar no WhatsApp",
}: {
  href: string;
  variant?: Variant;
  fullWidth?: boolean;
  children?: ReactNode;
}) {
  return (
    <CTA href={href} variant={variant} fullWidth={fullWidth} icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />}>
      {children}
    </CTA>
  );
}
