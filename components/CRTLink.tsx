"use client";

import Link from "next/link";
import { useCRTTransition } from "./CRTTransitionProvider";
import { usePathname } from "next/navigation";

type CRTLinkProps = {
  children: React.ReactNode;
  href: string;
  external?: boolean;
  className?: string;
  "aria-label"?: string;
  onClick?: (e?: React.MouseEvent<HTMLAnchorElement>) => void;
};

export function CRTLink({
  children,
  href,
  external = false,
  className,
  "aria-label": ariaLabel,
  onClick,
}: CRTLinkProps) {
  const { navigate } = useCRTTransition();
  const pathname = usePathname();

  const isCurrent = href === pathname;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let modifier clicks (ctrl/cmd) open normally
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    // Right click
    if (e.button !== 0) return;

    e.preventDefault();

    if (external || isCurrent) {
      onClick?.();
      return;
    }

    navigate(href).catch(() => {
      // Navigation failed - safety net
    });
  };

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={ariaLabel}
        onClick={(e) => {
          if (onClick) onClick();
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
