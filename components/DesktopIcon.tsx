"use client";

import Link from "next/link";

type DesktopIconProps = {
  label: string;
  icon: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
};

export function DesktopIcon({
  label,
  icon,
  href,
  external,
  onClick,
  className,
  size = "md",
}: DesktopIconProps) {
  const sizeClass = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-20 h-20",
  }[size];

  const handleClick = (e: React.MouseEvent) => {
    if (external && href) {
      return;
    }
    e.preventDefault();
    onClick?.();
  };

  const linkProps = href
    ? {
        href,
        target: external ? "_blank" : undefined,
        rel: external ? "noopener noreferrer" : undefined,
        onClick: external ? undefined : handleClick,
        className: "desktop-icon-link",
      }
    : { onClick: handleClick, className: "desktop-icon-link" };

  return (
    <div className={`desktop-icon ${className ?? ""}`}>
      <a {...linkProps} aria-label={label}>
        <div className={`desktop-icon-frame ${sizeClass}`}>
          {icon}
        </div>
        <span className="desktop-icon-label mono caption">{label}</span>
      </a>
    </div>
  );
}
