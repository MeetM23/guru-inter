"use client";

import React, { useEffect, useRef } from "react";
import type { IconHandle, PulsoIcon, BaseIconProps } from "pulsoicon-react";

export type IconAnimationMode = "hover" | "loop" | "infinite" | "active" | "static";

export interface InteractiveIconProps extends BaseIconProps {
  icon: PulsoIcon;
  mode?: IconAnimationMode;
  /** Milliseconds to wait between cycles when mode="loop" (defaults to 4000ms) */
  intervalMs?: number;
  /** Controlled active state when mode="active" */
  active?: boolean;
  className?: string;
}

const TRIGGER_SELECTOR =
  'button, a, label, summary, [role="button"], [role="menuitem"], [role="tab"], [role="link"], [data-icon-trigger]';

/**
 * InteractiveIcon wraps PulsoIcon with explicit interaction modes:
 * - `hover` (default): Plays on hover/focus of parent button/link/card (data-icon-trigger).
 * - `loop`: Plays periodically with a calm pause (e.g. live desk signals, active status).
 * - `infinite`: Plays continuously in an unbroken rhythm (process tracking, ticker badges).
 * - `active`: Plays driven by state (tab selection, accordion expansion, form validation).
 * - `static`: Static rendering with motion disabled.
 */
export default function InteractiveIcon({
  icon: IconComponent,
  mode = "hover",
  intervalMs = 4000,
  active = false,
  className = "",
  size = 20,
  color = "currentColor",
  strokeWidth = 2,
  ...rest
}: InteractiveIconProps) {
  const iconRef = useRef<IconHandle>(null);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const isMountedRef = useRef(false);
  const prevActiveRef = useRef(active);

  useEffect(() => {
    const mountTimer = setTimeout(() => {
      isMountedRef.current = true;
    }, 60);
    return () => {
      isMountedRef.current = false;
      clearTimeout(mountTimer);
    };
  }, []);

  // Safe hover/focus listener (prevents uncaught controls.start() rejections on unmount/transition)
  useEffect(() => {
    if (mode !== "hover") return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const trigger = wrapper.closest(TRIGGER_SELECTOR) ?? wrapper;
    const handleEnter = () => {
      if (!isMountedRef.current) return;
      Promise.resolve(iconRef.current?.startAnimation?.()).catch(() => {});
    };
    const handleLeave = () => {
      if (!isMountedRef.current) return;
      Promise.resolve(iconRef.current?.stopAnimation?.()).catch(() => {});
    };

    trigger.addEventListener("pointerenter", handleEnter);
    trigger.addEventListener("pointerleave", handleLeave);
    trigger.addEventListener("focusin", handleEnter);
    trigger.addEventListener("focusout", handleLeave);

    return () => {
      trigger.removeEventListener("pointerenter", handleEnter);
      trigger.removeEventListener("pointerleave", handleLeave);
      trigger.removeEventListener("focusin", handleEnter);
      trigger.removeEventListener("focusout", handleLeave);
    };
  }, [mode]);

  // Periodic Loop effect (calm, editorial pulse)
  useEffect(() => {
    if (mode !== "loop") return;

    let alive = true;
    let timer: ReturnType<typeof setTimeout>;

    const runLoop = async () => {
      await new Promise((r) => {
        timer = setTimeout(r, 150);
      });

      while (alive) {
        if (isMountedRef.current && iconRef.current?.startAnimation) {
          try {
            await iconRef.current.startAnimation();
          } catch {
            // gracefully ignore if cancelled
          }
        }
        if (!alive) break;
        await new Promise((r) => {
          timer = setTimeout(r, intervalMs);
        });
      }
    };

    runLoop();

    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [mode, intervalMs]);

  // Infinite effect (continuous rhythm)
  useEffect(() => {
    if (mode !== "infinite") return;

    let alive = true;
    let timer: ReturnType<typeof setTimeout>;

    const runInfinite = async () => {
      await new Promise((r) => {
        timer = setTimeout(r, 150);
      });

      while (alive) {
        if (isMountedRef.current && iconRef.current?.startAnimation) {
          try {
            await iconRef.current.startAnimation();
          } catch {
            // ignore
          }
        }
        if (!alive) break;
        await new Promise((r) => {
          timer = setTimeout(r, 600);
        });
      }
    };

    runInfinite();

    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [mode]);

  // Active state-driven trigger (never fires synchronously on initial mount)
  useEffect(() => {
    if (mode !== "active") return;
    if (prevActiveRef.current === active) return;
    prevActiveRef.current = active;

    if (!isMountedRef.current) return;
    const fn = active ? iconRef.current?.startAnimation : iconRef.current?.stopAnimation;
    Promise.resolve(fn?.()).catch(() => {});
  }, [mode, active]);

  if (mode === "static") {
    return (
      <IconComponent
        animated={false}
        size={size}
        color={color}
        strokeWidth={strokeWidth}
        className={className}
        {...rest}
      />
    );
  }

  return (
    <span ref={wrapperRef} className="inline-flex items-center justify-center shrink-0">
      <IconComponent
        ref={iconRef}
        autoAnimated={false}
        size={size}
        color={color}
        strokeWidth={strokeWidth}
        className={className}
        {...rest}
      />
    </span>
  );
}
