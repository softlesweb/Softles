"use client";

import { useEffect, useRef, useState } from "react";

// A rebuild of the NeoLeaf preloader, matched beat for beat: the wordmark is a
// dim plate, a white wave rises through it over about three seconds, the count
// in the corner tracks it, and then the plate goes solid white, blows up past the
// edges of the screen and fades, taking the overlay with it.
const VW = 1000; // wordmark viewBox — the reference box is 962x192, same ratio
const VH = 200;

const HOLD_MS = 400; // beat at 0% before the wave starts
const FILL_MS = 2600; // the wave's rise
// When the page's JavaScript arrives late (slow phone or network), the time
// already spent looking at the overlay counts towards the timeline, so the wave
// never starts from scratch on a screen the visitor has been watching for
// seconds. It still gets at least this long to rise.
const MIN_FILL_MS = 1200;
// Waiting for a slow route: the count stops here and creeps towards 99% until
// the page arrives, so it never sits frozen on "100%".
const WAIT_AT = 0.9;
const OUT_COUNTER_MS = 250; // .to(loadingProgress, { duration: .25 })
const OUT_SOLID_AT = 250; // then the plate fills solid
const OUT_SOLID_MS = 500; // gsap default duration
const OUT_BLOW_AT = 550; // starts inside the solid tween, so it reads as one beat
const OUT_BLOW_MS = 550; // quick, eased blow-up — the long linear zoom felt sluggish
const OUT_FADE_AT = 850;
const OUT_FADE_MS = 400;
const OUT_TOTAL = 1250;
// Longest we will wait at 100% for the route to commit. If a click is
// intercepted somewhere downstream the navigation never lands, and without this
// cap the overlay would sit on a scroll-locked page forever.
const MAX_WAIT_MS = 5000;

const clamp01 = (n) => (n < 0 ? 0 : n > 1 ? 1 : n);

// The reference draws this on a canvas; the same curve works as an SVG path.
// y = v*e - sin(0.02t + m) * sin(0.01t + m) * sin(0.05t + m) * amp, plotted at x = 3t.
function wavePath(p, phase, widthPx, amp) {
  const s = VW / (widthPx || VW); // viewBox units per CSS pixel
  const ampV = amp * s;
  const vV = VH + 1.75 * ampV; // canvas is taller than the box so the crest never clips
  const level = vV * (1 - p) - 0.875 * ampV; // canvas is centred, so half the extra sits above
  const bottom = VH + 0.875 * ampV;
  const steps = 96;
  let d = `M 0 ${bottom.toFixed(1)}`;
  for (let i = 0; i <= steps; i += 1) {
    const x = (VW / steps) * i;
    const t = x / s / 3; // the reference plots sample t at x = 3t
    const y =
      level -
      Math.sin(0.02 * t + phase) * Math.sin(0.01 * t + phase) * Math.sin(0.05 * t + phase) * ampV;
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d} L ${VW} ${bottom.toFixed(1)} L 0 ${bottom.toFixed(1)} Z`;
}

export default function BrandPreloader({ ready = true, onDone, fromPageStart = false }) {
  const [gone, setGone] = useState(false);
  const rootRef = useRef(null);
  const boxRef = useRef(null);
  const pathRef = useRef(null);
  const solidRef = useRef(null);
  const counterRef = useRef(null);
  const progressRef = useRef(null);
  // On a client-side navigation the overlay holds near the end until the new
  // page has committed, then finishes and plays its exit.
  const readyRef = useRef(ready);
  const onDoneRef = useRef(onDone);
  readyRef.current = ready;
  onDoneRef.current = onDone;

  useEffect(() => {
    // JavaScript is running: stop the CSS breathing that covered the wait for it.
    boxRef.current?.classList.remove("sl-prehydrate");

    // The page must not scroll underneath the overlay.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.innerWidth >= 1025;
    const amp = isDesktop ? 50 : 25; // the reference's wave height
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      document.body.style.overflow = prev;
      window.scrollTo(0, 0);
      setGone(true);
      onDoneRef.current?.();
    };

    if (reduced) {
      const from = performance.now();
      const t = setInterval(() => {
        if (readyRef.current || performance.now() - from > MAX_WAIT_MS) {
          clearInterval(t);
          finish();
        }
      }, 120);
      return () => {
        clearInterval(t);
        document.body.style.overflow = prev;
      };
    }

    // On first load, performance.now() is the time since the page started
    // loading, i.e. how long the server-rendered overlay has already been up.
    const late = fromPageStart ? performance.now() : 0;
    const hold = Math.max(0, HOLD_MS - late);
    const fill = late > HOLD_MS ? Math.max(MIN_FILL_MS, FILL_MS - (late - HOLD_MS)) : FILL_MS;
    const start = performance.now();
    let raf;
    let last = start;
    let shown = 0; // progress on screen, 0..1
    let shownPct = -1;
    let capFrom = null; // when we started waiting for the route
    let gaveUp = false; // waited out MAX_WAIT_MS — finish without the route
    let exitFrom = null;

    const tick = (now) => {
      const t = now - start;
      const dt = now - last;
      last = now;
      const widthPx = boxRef.current?.offsetWidth || 0;

      let target = clamp01((t - hold) / fill);
      if (!readyRef.current && !gaveUp && target > WAIT_AT) {
        if (capFrom === null) capFrom = now;
        if (now - capFrom > MAX_WAIT_MS) gaveUp = true; // the route is not coming
        target = WAIT_AT + (0.99 - WAIT_AT) * (1 - Math.exp(-(now - capFrom) / 2500));
      }
      // Follows the timeline exactly, except after a wait, when it eases up to
      // the end instead of jumping.
      if (capFrom === null || target <= shown) shown = Math.max(shown, target);
      else shown += (target - shown) * Math.min(1, dt / 140);
      if (1 - shown < 0.004) shown = 1;

      if (pathRef.current) {
        pathRef.current.setAttribute("d", wavePath(shown, (t / 1000) * 1.8, widthPx, amp));
      }
      const value = Math.round(shown * 100);
      if (value !== shownPct && counterRef.current) {
        shownPct = value;
        counterRef.current.textContent = String(value);
      }

      if (shown < 1) return;
      if (exitFrom === null) exitFrom = now;
      const e = now - exitFrom;
      if (progressRef.current) {
        progressRef.current.style.opacity = String(1 - clamp01(e / OUT_COUNTER_MS));
      }
      if (solidRef.current) {
        solidRef.current.style.opacity = String(clamp01((e - OUT_SOLID_AT) / OUT_SOLID_MS));
      }
      if (boxRef.current) {
        const k = clamp01((e - OUT_BLOW_AT) / OUT_BLOW_MS);
        const ke = k * k * (3 - 2 * k); // smoothstep: settles fast without the linear drag
        const targetScale = (window.innerWidth / (widthPx || 1)) * (isDesktop ? 2 : 1.5);
        boxRef.current.style.transform = `scale(${1 + (targetScale - 1) * ke})`;
        boxRef.current.style.opacity = String(1 - ke);
      }
      if (rootRef.current) {
        rootRef.current.style.opacity = String(1 - clamp01((e - OUT_FADE_AT) / OUT_FADE_MS));
      }
      if (e >= OUT_TOTAL) {
        finish();
        stop();
      }
    };

    const frame = () => {
      if (done) return;
      tick(performance.now());
      // Only queue the next frame if this one did not end the timeline, or the
      // loop would keep running (and keep yanking the page back to the top).
      if (!done) raf = requestAnimationFrame(frame);
    };
    // rAF pauses in a background tab and can stall when a tab is throttled or
    // not compositing, so a slow interval keeps the timeline moving regardless:
    // the overlay can never be left frozen on a locked page.
    const keepAlive = setInterval(() => {
      if (!done) tick(performance.now());
    }, 150);
    function stop() {
      cancelAnimationFrame(raf);
      clearInterval(keepAlive);
    }

    raf = requestAnimationFrame(frame);
    return () => {
      stop();
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      data-preloader=""
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[130] flex select-none items-center justify-center bg-page text-center text-ink"
    >
      <span className="sr-only">Loading SoftLes</span>
      <div className="relative w-full max-w-[80%] md:max-w-[70%] lg:max-w-[740px] xl:max-w-[900px]">
        <div ref={boxRef} className="sl-prehydrate relative w-full will-change-transform">
          <svg viewBox={`0 0 ${VW} ${VH}`} className="block w-full overflow-visible" aria-hidden="true">
            <defs>
              <clipPath id="sl-wordmark">
                <text
                  x={VW / 2}
                  y={162}
                  textAnchor="middle"
                  fontSize="176"
                  fontWeight="700"
                  letterSpacing="-6"
                  textLength={VW - 16}
                  lengthAdjust="spacingAndGlyphs"
                  style={{ fontFamily: "var(--font-display), system-ui, sans-serif" }}
                >
                  SoftLes
                </text>
              </clipPath>
            </defs>
            <g clipPath="url(#sl-wordmark)">
              {/* The dim plate the wordmark is cut out of */}
              <rect x="0" y="-120" width={VW} height={VH + 240} fill="#AAAAAA" opacity="0.3" />
              {/* The wave */}
              <path ref={pathRef} d={wavePath(0, 0, VW, 50)} fill="#FFFFFF" />
              {/* Goes solid just before the wordmark blows up */}
              <rect
                ref={solidRef}
                x="0"
                y="-120"
                width={VW}
                height={VH + 240}
                fill="#FFFFFF"
                style={{ opacity: 0 }}
              />
            </g>
          </svg>
        </div>
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute right-0 top-full mt-1 text-[11px] font-medium sm:text-sm"
        >
          loading...{" "}
          <span ref={counterRef} className="inline-block text-right tabular-nums">
            0
          </span>
          %
        </div>
      </div>
    </div>
  );
}
