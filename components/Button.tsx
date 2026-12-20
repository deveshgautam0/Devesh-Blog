"use client";

import Link from "next/link";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "icon"
  | "text"
  | "accent"
  | "outline";

type ButtonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  asChild = false,
  href,
  onClick,
  disabled,
  className,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const base =
    "btn " +
    {
      primary: "btn--primary",
      secondary: "btn--outline",
      icon: "btn-icon",
      text: "",
      accent: "btn--accent",
      outline: "btn--outline",
    }[variant] +
    " " +
    {
      sm: "btn-sm",
      md: "",
      lg: "btn-lg",
    }[size];

  const classes = [base, className].filter(Boolean).join(" ").trim();

  const commonProps = {
    className: classes,
    disabled,
    "aria-label": ariaLabel,
    onClick,
  } as Record<string, unknown>;

  if (asChild && href) {
    return (
      <Link href={href} {...commonProps}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} {...commonProps}>
        {children}
      </a>
    );
  }

  return <button type="button" {...commonProps}>{children}</button>;
}

export type { ButtonProps, ButtonVariant };
