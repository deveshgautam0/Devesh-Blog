"use client";

import { CRTLink } from "./CRTLink";

type DesktopIconProps = {
  label: string;
  icon: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: (e?: React.MouseEvent) => void;
  className?: string;
  size?: "sm" | "md" | "lg";
};

export function DesktopIcon({
  label,
  icon,
  href,
  external = false,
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

  const iconElement = (
    <div className={`desktop-icon-frame ${sizeClass}`}>
      {icon}
    </div>
  );

  if (external && href) {
    return (
      <div className={`desktop-icon ${className ?? ""}`}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="desktop-icon-link"
          aria-label={label}
        >
          {iconElement}
          <span className="desktop-icon-label mono caption">{label}</span>
        </a>
      </div>
    );
  }

  return (
    <div className={`desktop-icon ${className ?? ""}`}>
      <CRTLink
        href={href ?? "#"}
        className="desktop-icon-link"
        aria-label={label}
        onClick={(e?: React.MouseEvent<HTMLAnchorElement>) => {
          if (onClick) onClick(e);
          if (e && (!href || href.startsWith("#"))) {
            e.preventDefault();
            onClick?.();
          }
        }}
      >
        {iconElement}
        <span className="desktop-icon-label mono caption">{label}</span>
      </CRTLink>
    </div>
  );
}
