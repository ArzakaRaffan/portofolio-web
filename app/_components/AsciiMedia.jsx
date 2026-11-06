"use client";
import { useEffect, useRef } from "react";
import { RAMP } from "./AsciiField";

const CW = 8, CH = 13;          // glyph cell, CSS px
const SCRAMBLE = "!<>-_\\/[]{}=+*^?#";
const INK = "#0E0E0E", PAPER = "rgba(242,241,236,0.85)", HOT = "#FF4D00";
const DEVELOP_MS = 1000;
const OPEN_MS = 1700, CLOSE_MS = 800; // melt timing
const PLAY_AT = 0.3;                  // video starts once the melt is this far along
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const BAND = 5;                 // rows of scrambled glyphs at the typing front
const RIM = 22;                 // px of melting glyphs around the reveal hole
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
// Stable per-cell threshold, so the hole edge breaks up cell by cell instead of as a clean circle.
const noise = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997 / 997;

/**
 * Color media under an ASCII rendering of itself (same ramp as the hero field).
 * - develop: on first view the glyphs type in top-down behind a scrambled accent band.
 * - mode "flood": hovering the host ([data-ascii-host] or the box) melts a hole from the
 *   entry point until the color media fills the box; video plays meanwhile.
 *   Touch screens open it while the box sits mid-viewport.
 * - mode "open": melts open from the center after `delay`, or starts open with `instant`
 *   (video picks up at `startAt` seconds, so a hand-off from the gallery doesn't jump).
 * - hold: stay open while set (its detail panel is up); melts shut shortly after release.
 */
export function AsciiMedia({ img, video, mode = "flood", delay = 0, develop = true, instant = false, startAt = 0, hold = false, className = "" }) {
  const box = useRef(null);
  const cv = useRef(null);
  const vid = useRef(null);
  const held = useRef(hold);
  const api = useRef(null);
  useEffect(() => {
    held.current = hold;
    if (hold) return;
    const t = setTimeout(() => api.current?.release(), 450); // after the panel has flown back
    return () => clearTimeout(t);
  }, [hold]);

  useEffect(() => {
    const canvas = cv.current, el = box.current, v = vid.current;
    const ctx = canvas.getContext("2d");
    const off = document.createElement("canvas");
    const octx = off.getContext("2d", { willReadFrequently: true });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = `11px ${getComputedStyle(document.body).getPropertyValue("--font-geist-mono") || "monospace"}, monospace`;
    const s = {
      w: 0, h: 0, cols: 1, rows: 1, L: new Float32Array(1), base: null,
      dev: develop && !reduce ? 0 : 1, devStart: null,
      r: 0, rT: 0, cx: 0, cy: 0, raf: 0, playing: false, anim: null, wantPlay: false,
    };
    const maxR = () => Math.hypot(Math.max(s.cx, s.w - s.cx), Math.max(s.cy, s.h - s.cy)) + RIM * 2;

    const sample = (src, sw, sh) => {
      if (!sw || !sh) return;
      const { cols, rows } = s;
      const k = Math.max(cols / sw, (rows * CH / CW) / sh); // object-cover in cell space (cells are taller than wide)
      const dw = sw * k, dh = (sh * k * CW) / CH;
      octx.drawImage(src, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
      const d = octx.getImageData(0, 0, cols, rows).data;
      for (let i = 0, o = 0; i < s.L.length; i++, o += 4) s.L[i] = (0.2126 * d[o] + 0.7152 * d[o + 1] + 0.0722 * d[o + 2]) / 255;
      // Auto-levels: stretch the 5th–95th percentile to the full ramp, so a bright game
      // screen isn't a wall of "@" and a dark UI isn't a wall of "·". The darkest stay blank.
      const sorted = Float32Array.from(s.L).sort();
      const lo = sorted[(sorted.length * 0.05) | 0], hi = sorted[(sorted.length * 0.95) | 0];
      const span = Math.max(0.08, hi - lo);
      for (let i = 0; i < s.L.length; i++) s.L[i] = clamp01((s.L[i] - lo) / span);
    };

    // Ink is painted only where the media stays covered, in runs per row overlapping the next
    // row by 1px; clearing cell by cell left hairline seams at fractional DPRs (rows of 13px at 1.5x).
    const shut = new Float32Array(1024); // per-cell melt value of the current row
    const draw = () => {
      const { cols, rows, L, w, h } = s;
      ctx.clearRect(0, 0, w, h);
      if (s.r >= maxR() && s.dev >= 1) return; // fully open
      const front = s.dev * (rows + BAND);
      let color = "";
      for (let y = 0; y < rows; y++) {
        const g = clamp01((front - y) / BAND);
        const py = y * CH;
        if (g <= 0) { ctx.fillStyle = INK; ctx.fillRect(0, py, w, h - py); break; } // not typed yet
        let run = -1;
        ctx.fillStyle = INK;
        for (let x = 0; x <= cols; x++) {
          let m = -9;
          if (x < cols && s.r > 0.5) m = (s.r - Math.hypot(x * CW + CW / 2 - s.cx, py + CH / 2 - s.cy)) / RIM;
          shut[x] = m;
          const open = x === cols || m > noise(x, y);
          if (!open && run < 0) run = x;
          else if (open && run >= 0) { ctx.fillRect(run * CW, py, (x - run) * CW, CH + 1); run = -1; }
        }
        color = INK;
        for (let x = 0; x < cols; x++) {
          const px = x * CW;
          const m = shut[x];
          let hot = g < 1;
          if (s.r > 0.5) {
            if (m > noise(x, y)) continue;
            if (m > -1) hot = true;
          }
          let ch;
          if (hot) {
            if (Math.random() < 0.35) continue;
            ch = SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0];
          } else {
            ch = RAMP[Math.floor(L[y * cols + x] * (RAMP.length - 0.01))];
            if (ch === " ") continue;
          }
          const c = hot ? HOT : PAPER;
          if (c !== color) ctx.fillStyle = color = c;
          ctx.fillText(ch, px, py);
        }
      }
    };

    const tick = (now) => {
      s.raf = 0;
      let busy = false;
      if (s.devStart != null && s.dev < 1) {
        const p = Math.min(1, (now - s.devStart) / DEVELOP_MS);
        s.dev = 1 - Math.pow(1 - p, 2);
        busy = p < 1;
      }
      if (s.anim) {
        const a = s.anim, p = Math.min(1, (now - a.t0) / a.dur);
        s.r = a.from + (a.to - a.from) * ease(p);
        if (s.wantPlay && p >= PLAY_AT) { s.wantPlay = false; play(); }
        if (p < 1) busy = true; else s.anim = null;
      }
      if (s.playing && v && v.readyState >= 2 && s.r < maxR()) sample(v, v.videoWidth, v.videoHeight);
      draw();
      if (busy || (s.playing && s.r < maxR())) s.raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!s.raf) s.raf = requestAnimationFrame(tick); };

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      s.w = w; s.h = h;
      s.cols = Math.ceil(w / CW); s.rows = Math.ceil(h / CH);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = font;
      ctx.textBaseline = "top";
      off.width = s.cols; off.height = s.rows;
      s.L = new Float32Array(s.cols * s.rows);
      if (s.base) sample(s.base, s.base.naturalWidth, s.base.naturalHeight);
      if (s.rT > 0) { s.cx = w / 2; s.cy = h / 2; s.r = s.rT = maxR(); }
      draw();
    };

    const toPx = (e) => {
      const r = canvas.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * s.w, ((e.clientY - r.top) / r.height) * s.h];
    };
    const play = () => { if (v) { s.playing = true; v.play().catch(() => {}); } };
    const pause = () => { if (v) { s.playing = false; v.pause(); } };
    const tween = (to, dur) => {
      s.rT = to;
      if (reduce) { s.r = to; s.anim = null; }
      else s.anim = { from: s.r, to, t0: performance.now(), dur };
    };
    const open = (x, y) => {
      if (s.r < 1) { s.cx = x; s.cy = y; if (v) v.currentTime = 0; } // fresh hover: melt from the cursor, video from the top
      tween(maxR(), OPEN_MS);
      s.wantPlay = !reduce;
      if (reduce) play();
      kick();
    };
    const close = () => { tween(0, CLOSE_MS); s.wantPlay = false; pause(); kick(); };
    let over = false;
    const leave = () => { over = false; if (!held.current) close(); };
    api.current = { release: () => { if (!over && s.rT > 0) close(); } };

    const host = mode === "open" ? null : el.closest("[data-ascii-host]") || el;
    const onEnter = (e) => { if (e.pointerType === "mouse") { over = true; open(...toPx(e)); } };
    const onLeave = (e) => { if (e.pointerType === "mouse") leave(); };
    const onFocus = (e) => { if (e.target.matches(":focus-visible")) open(s.w / 2, s.h / 2); };
    if (host) {
      host.addEventListener("pointerenter", onEnter);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("focusin", onFocus);
      host.addEventListener("focusout", leave);
    }

    let mid;
    if (host && !matchMedia("(hover: hover)").matches) {
      mid = new IntersectionObserver(([en]) => (en.isIntersecting ? open(s.w / 2, s.h / 2) : leave()), { rootMargin: "-35% 0px -35% 0px" });
      mid.observe(el);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let openT;
    const image = new Image();
    image.onload = () => {
      s.base = image;
      resize();
      if (mode !== "open") return;
      if (instant || reduce) { s.cx = s.w / 2; s.cy = s.h / 2; s.r = s.rT = maxR(); if (v) v.currentTime = startAt; play(); draw(); kick(); }
      else openT = setTimeout(() => open(s.w / 2, s.h / 2), delay);
    };
    image.src = img;

    let timer;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting || s.devStart != null || s.dev >= 1) return;
      timer = setTimeout(() => { s.devStart = performance.now(); kick(); }, delay);
      io.disconnect();
    }, { threshold: 0.2 });
    io.observe(el);

    return () => {
      cancelAnimationFrame(s.raf);
      clearTimeout(timer);
      clearTimeout(openT);
      pause();
      ro.disconnect();
      io.disconnect();
      mid?.disconnect();
      if (host) {
        host.removeEventListener("pointerenter", onEnter);
        host.removeEventListener("pointerleave", onLeave);
        host.removeEventListener("focusin", onFocus);
        host.removeEventListener("focusout", leave);
      }
    };
  }, [img, video, mode, delay, develop, instant]); // startAt is read once, at mount

  return (
    <div ref={box} className={`relative overflow-hidden bg-ink ${className}`}>
      {video
        ? <video ref={vid} src={video} poster={img} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
        : <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      <canvas ref={cv} className="absolute inset-0 h-full w-full" aria-hidden="true" />
    </div>
  );
}
