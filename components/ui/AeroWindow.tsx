"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Minus, Square, X } from "lucide-react";
import type { WindowAnchorId } from "@/components/os/OSProvider";
import {
  KiraWindowBackSlot,
  KiraWindowFrontSlot,
} from "@/components/mascot/KiraWindowSlots";

type TitlebarTheme = "blue" | "sakura" | "lilac" | "mint";

interface AeroWindowProps {
  title: string;
  icon?: React.ReactNode;
  theme?: TitlebarTheme;
  showMenuBar?: boolean;
  menuItems?: string[];
  draggable?: boolean;
  compact?: boolean;
  className?: string;
  bodyClassName?: string;
  headerBadge?: React.ReactNode;
  anchorId?: WindowAnchorId;
  onClose?: () => void;
  children: React.ReactNode;
}

const TITLEBAR_MAP: Record<TitlebarTheme, string> = {
  blue: "aero-titlebar",
  sakura: "aero-titlebar-sakura",
  lilac: "aero-titlebar-lilac",
  mint: "aero-titlebar-mint",
};

const BORDER_MAP: Record<TitlebarTheme, string> = {
  blue: "border-[#1E40AF]",
  sakura: "border-[#9D174D]",
  lilac: "border-[#5B21B6]",
  mint: "border-[#166534]",
};

export function AeroWindow({
  title,
  icon,
  theme = "blue",
  showMenuBar = false,
  menuItems = ["Fichier", "Édition", "Affichage"],
  draggable = false,
  compact = false,
  className = "",
  bodyClassName = "",
  headerBadge,
  anchorId,
  onClose,
  children,
}: AeroWindowProps) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const canDrag = draggable && isDesktop;

  const windowBox = (
    <div
      className={`relative z-10 ${compact ? "aero-window-sm" : "aero-window"} ${BORDER_MAP[theme]} ${className}`}
    >
      {/* Titlebar */}
      <div
        className={`${TITLEBAR_MAP[theme]} relative flex items-center justify-between gap-2 overflow-hidden ${
          compact ? "px-2.5 py-1.5" : "px-3 py-2"
        } text-white ${
          canDrag ? "cursor-grab active:cursor-grabbing" : ""
        }`}
      >
        {/* Subtle Frutiger Aero top specular highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-white/30 to-transparent"
        />

        <div className="relative flex min-w-0 items-center gap-1.5">
          {icon && <span className="shrink-0">{icon}</span>}
          <span
            className={`font-mono truncate font-bold tracking-tight drop-shadow-[0_1px_1px_rgba(15,23,42,0.45)] ${
              compact ? "text-[11px]" : "text-xs sm:text-[13px]"
            }`}
          >
            {title}
          </span>
          {headerBadge}
        </div>

        <div className="relative flex shrink-0 items-center gap-1" aria-hidden={!onClose}>
          {!compact && (
            <>
              <span
                aria-hidden="true"
                className="aero-control-orb aero-orb-blue hidden sm:inline-flex"
              >
                <Minus className="h-3 w-3 stroke-[3]" />
              </span>
              <span
                aria-hidden="true"
                className="aero-control-orb aero-orb-blue hidden sm:inline-flex"
              >
                <Square className="h-2.5 w-2.5 stroke-[2.6]" />
              </span>
            </>
          )}
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Fermer la fenêtre ${title}`}
              className="aero-control-orb aero-orb-close cursor-pointer"
            >
              <X className="h-3 w-3 stroke-[3]" />
            </button>
          ) : (
            <span aria-hidden="true" className="aero-control-orb aero-orb-close">
              <X className="h-3 w-3 stroke-[3]" />
            </span>
          )}
        </div>
      </div>

      {/* Subtle Win98-style fake menu bar */}
      {showMenuBar && (
        <div
          aria-hidden="true"
          className="flex items-center gap-4 border-b border-[#CBD5E1] bg-gradient-to-b from-[#FFFFFF] to-[#E9F2FC] px-3.5 py-1 text-[11px] font-medium text-[#334155] select-none"
        >
          {menuItems.map((item) => (
            <span key={item} className="hover:text-[#0F172A]">
              {item}
            </span>
          ))}
        </div>
      )}

      {/* Window Body */}
      <div className={`aero-window-inner-bevel relative bg-[#F5FAFF]/96 ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );

  const anchoredContent = anchorId ? (
    <div className="relative" data-window-anchor={anchorId}>
      <KiraWindowBackSlot anchorId={anchorId} />
      {windowBox}
      <KiraWindowFrontSlot anchorId={anchorId} />
    </div>
  ) : (
    windowBox
  );

  if (canDrag) {
    return (
      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.08}
        dragConstraints={{ left: -120, right: 120, top: -60, bottom: 140 }}
        whileDrag={{ scale: 1.02, zIndex: 40 }}
        className="relative"
      >
        {anchoredContent}
      </motion.div>
    );
  }

  return anchoredContent;
}
