"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { lenisRef } from "@/lib/lenis";

const HEADER_OFFSET = 80; // keeps anchor targets clear of the fixed header

export default function SmoothScroll() {
  useEffect(() => {
    // Respect users who ask for less motion: keep native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1, // lower = smoother/slower, higher = snappier
      wheelMultiplier: 1,
      anchors: { offset: -HEADER_OFFSET }, // smooth-scroll for href="#section" links
    });
    lenisRef.current = lenis;

    // The loader (or anything else) may have locked scrolling before we mounted.
    const html = document.documentElement;
    // The intro loader is on screen (it restarts Lenis when it fades out).
    if (
      document.querySelector("[data-loader]") ||
      html.style.overflow === "hidden" ||
      document.body.style.overflow === "hidden"
    )
      lenis.stop();

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return null;
}
