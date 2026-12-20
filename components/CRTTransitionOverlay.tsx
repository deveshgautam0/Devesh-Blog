"use client";

import { useCRTTransition } from "./CRTTransitionProvider";

type TransitionState =
  | "idle"
  | "powering-off"
  | "screen-line"
  | "line-contracting"
  | "black"
  | "powering-on"
  | "settling";

export function CRTTransitionOverlay() {
  const { state } = useCRTTransition();

  const isActive = state !== "idle";
  const isCollapsed =
    state === "screen-line" ||
    state === "line-contracting" ||
    state === "black" ||
    state === "powering-on";
  const lineVisible =
    state === "screen-line" ||
    state === "line-contracting" ||
    state === "powering-on" ||
    state === "settling";
  const lineContracted =
    state === "line-contracting" || state === "black";
  const isPoweringOn = state === "powering-on";
  const isSettling = state === "settling";

  return (
    <div
      className={`crt-transition-overlay ${
        isActive ? "active" : ""
      } ${isSettling ? "settling" : ""}`}
      aria-hidden="true"
    >
      <div
        className={`crt-transition-screen ${
          isCollapsed ? "collapsed" : ""
        } ${isPoweringOn ? "power-on-screen" : ""}`}
      >
        <div
          className={`crt-transition-line ${
            lineVisible ? "visible" : ""
          } ${lineContracted ? "contracted" : ""} ${
            isPoweringOn ? "power-on-line" : ""
          }`}
        />
      </div>
    </div>
  );
}
