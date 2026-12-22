"use client";
import { useEffect, useRef, useState } from "react";
import { LOADER_PLAYBACK_RATE as PLAYBACK_RATE } from "@/lib/loader"; // speed is set in lib/loader.js
import { startScroll } from "@/lib/lenis";

const LOADER_DURATION = 3000; // loader stays on screen for exactly 3s, then fades out
const FADE_DURATION = 700; // matches Tailwind duration-700
const VIDEO_BG = "#113620"; // background colour inside loader.mp4

const setRate = (v) => {
  if (v) {
    v.defaultPlaybackRate = PLAYBACK_RATE;
    v.playbackRate = PLAYBACK_RATE;
  }
};

export default function Loader() {
  const [state, setState] = useState("show"); // show -> hide -> gone
  const [bg, setBg] = useState(VIDEO_BG);
  const video = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("gone");
      return;
    }
    document.documentElement.style.overflow = "hidden";

    const v = video.current;
    setRate(v);
    const finish = () => setState((s) => (s === "show" ? "hide" : s));
    const hideTimer = setTimeout(finish, LOADER_DURATION);

    const sample = () => {
      try {
        const c = document.createElement("canvas");
        c.width = c.height = 100;
        const ctx = c.getContext("2d");
        ctx.drawImage(v, 0, 0, 100, 100);
        const [r, g, b] = ctx.getImageData(5, 5, 1, 1).data;
        setBg(`rgb(${r},${g},${b})`);
      } catch {}
    };

    if (v.readyState >= 2) sample();
    else v.addEventListener("loadeddata", sample, { once: true });
    v.addEventListener("error", finish);
    if (v.paused && !v.ended) v.play().catch(finish);

    return () => {
      clearTimeout(hideTimer);
      v.removeEventListener("loadeddata", sample);
      v.removeEventListener("error", finish);
    };
  }, []);

  useEffect(() => {
    if (state === "show") return;
    document.documentElement.style.overflow = "";
    startScroll(); // let smooth scrolling run once the intro is fading out
    if (state === "hide") {
      const t = setTimeout(() => setState("gone"), FADE_DURATION);
      return () => clearTimeout(t);
    }
  }, [state]);

  if (state === "gone") return null;
  return (
    <div
      data-loader
      role="status"
      aria-label="Loading The Uttrayan"
      style={{ backgroundColor: bg }}
      className={`fixed inset-0 z-[100] grid place-items-center transition-opacity duration-700 ${state === "hide" ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <video
        ref={(el) => {
          video.current = el;
          setRate(el);
        }}
        src="/loader.mp4"
        muted
        playsInline
        autoPlay
        preload="auto"
        aria-hidden
        className="aspect-square w-[min(85vw,500px)] [clip-path:inset(1%)]"
      />
    </div>
  );
}