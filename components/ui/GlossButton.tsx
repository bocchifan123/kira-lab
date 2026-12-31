"use client";

import React from "react";
import { useOS } from "@/components/os/OSProvider";

type Variant = "blue" | "sakura" | "mint" | "glass";
type Size = "sm" | "md" | "lg";

interface GlossButtonProps {
  variant?: Variant;
  size?: Size;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  pulse?: boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  ariaLabel?: string;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  blue: "aero-gloss-btn",
  sakura: "aero-gloss-btn aero-gloss-pink",
  mint: "aero-gloss-btn aero-gloss-mint",
  glass: "aero-gloss-btn aero-gloss-glass",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "rounded-full px-3.5 py-1.5 text-xs",
  md: "rounded-full px-5 py-2.5 text-sm",
  lg: "rounded-full px-6 py-3 text-sm sm:text-base",
};

export function GlossButton({
  variant = "blue",
  size = "md",
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  className = "",
  pulse = false,
  onClick,
  ariaLabel,
  children,
}: GlossButtonProps) {
  const { playSound } = useOS();

  const classes = `${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${
    pulse ? "aero-pulse-cta" : ""
  } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${className}`;

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (!disabled) {
      playSound("click");
    }
    onClick?.(e);
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={handleClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={handleClick}
      className={classes}
    >
      {children}
    </button>
  );
}
