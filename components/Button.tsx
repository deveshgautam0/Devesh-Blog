"use client";

import { useCRTTransition } from "./CRTTransitionProvider";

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
  external?: boolean;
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
  external = false,
}: ButtonProps) {
  const { navigate } = useCRTTransition();
  const isExternal = external;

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

  const handleClick = (e: React.MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (e.button !== 0) return;
    e.preventDefault();

    // Hash-only links (same-page anchors)
    if (href && href.startsWith("#")) {
      window.location.href = href;
      onClick?.();
      return;
    }

    // External links or custom onClick
    if (isExternal || onClick) {
      onClick?.();
      return;
    }

    // Internal navigation via CRT transition
    navigate(href ?? "").catch(() => {
      // Safety net
    });
  };

  const commonProps = {
    className: classes,
    disabled,
    "aria-label": ariaLabel,
  } as Record<string, unknown>;

  // Navigation via href (internal or external)
  if (href && !asChild) {
    const tagProps = isExternal
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <a
        href={href}
        {...tagProps}
        {...commonProps}
        onClick={(e) => {
          if (isExternal) return;
          handleClick(e);
        }}
      >
        {children}
      </a>
    );
  }

  // asChild pattern
  if (asChild && href) {
    return (
      <a href={href} {...commonProps} onClick={handleClick}>
        {children}
      </a>
    );
  }

  // Plain button
  return (
    <button type="button" {...commonProps} onClick={handleClick}>
      {children}
    </button>
  );
}

export type { ButtonProps, ButtonVariant };
