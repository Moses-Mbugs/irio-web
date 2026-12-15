"use client";

import { useEffect, useRef } from "react";

const COLORS = ["232,93,38", "245,200,66", "45,155,111", "255,200,140"];
const FOOD_EMOJIS = ["🍚", "🥘", "🥬", "🍖", "🧄", "🥭", "🍍", "🍋", "🥑", "🌽", "🫓", "🫚", "🍵", "🧅", "🌶️"];
const DOT_COUNT = 90;
const MAX_FOOD = 8;
const SECRET = "ugali";

interface Dot { x: number; y: number; r: number; vy: number; vx: number; color: string; alpha: number }
interface Food {
  emoji: string; x: number; y: number; size: number; vy: number; vx: number;
  wobble: number; wSpeed: number; wAmp: number; rot: number; rotSpeed: number;
  alpha: number; life: number; maxLife: number;
}

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/**
 * Full-page particle canvas with floating food emoji, plus the easter eggs:
 * click empty space to pop a food emoji; type "ugali" or tap the hero logo
 * 5× to unlock Jiko Mode.
 */
export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const cleanups: (() => void)[] = [];
    let foodBurst: ((n: number) => void) | null = null;

    if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const ctx = canvas.getContext("2d")!;
      let dots: Dot[] = [];
      let food: Food[] = [];
      let raf = 0;
      let frame = 0;
      const timers = new Set<ReturnType<typeof setTimeout>>();

      const resetDot = (d: Partial<Dot>, seed = false): Dot => {
        Object.assign(d, {
          x: Math.random() * canvas.width,
          y: seed ? Math.random() * canvas.height : canvas.height + Math.random() * 100,
          r: Math.random() * 1.6 + 0.4,
          vy: Math.random() * 0.7 + 0.3,
          vx: (Math.random() - 0.5) * 0.35,
          color: pick(COLORS),
          alpha: 0,
        });
        return d as Dot;
      };

      const makeFood = (cx?: number, cy?: number): Food => ({
        emoji: pick(FOOD_EMOJIS),
        x: cx ?? Math.random() * canvas.width,
        y: cy ?? canvas.height + 20,
        size: Math.random() * 12 + 18,
        vy: Math.random() * 0.35 + 0.12,
        vx: (Math.random() - 0.5) * 0.4,
        wobble: Math.random() * Math.PI * 2,
        wSpeed: Math.random() * 0.025 + 0.008,
        wAmp: Math.random() * 1.2 + 0.4,
        rot: (Math.random() - 0.5) * 0.4,
        rotSpeed: (Math.random() - 0.5) * 0.006,
        alpha: 0,
        life: 0,
        maxLife: Math.random() * 320 + 220,
      });

      const spawnFood = (cx?: number, cy?: number) => {
        if (food.length >= MAX_FOOD) food.shift();
        food.push(makeFood(cx, cy));
      };

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        dots = Array.from({ length: DOT_COUNT }, () => resetDot({}, true));
      };

      const tick = () => {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (frame % 180 === 0 && food.length < MAX_FOOD) spawnFood();

        for (const p of dots) {
          p.y -= p.vy;
          p.x += p.vx;
          const fadeIn = Math.min(1, (canvas.height - p.y) / 120);
          const fadeOut = Math.min(1, Math.max(0, p.y / 80));
          p.alpha = fadeIn * fadeOut * 0.6;
          if (p.y < -10) resetDot(p);
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.shadowBlur = 7;
          ctx.shadowColor = ctx.fillStyle = `rgb(${p.color})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        food = food.filter((f) => {
          f.life++;
          f.y -= f.vy;
          f.wobble += f.wSpeed;
          f.x += Math.sin(f.wobble) * f.wAmp * 0.35;
          f.rot += f.rotSpeed;
          f.alpha = f.life < 30 ? f.life / 30 : f.life > f.maxLife - 40 ? (f.maxLife - f.life) / 40 : 1;
          ctx.save();
          ctx.globalAlpha = f.alpha * 0.88;
          ctx.font = f.size + "px serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.fillText(f.emoji, 0, 0);
          ctx.restore();
          return f.life < f.maxLife && f.y > -80;
        });

        raf = requestAnimationFrame(tick);
      };

      resize();
      tick();

      const onResize = () => resize();
      const onClick = (e: MouseEvent) => {
        if ((e.target as Element).closest("a, button, input, label")) return;
        spawnFood(e.clientX, e.clientY);
      };
      window.addEventListener("resize", onResize, { passive: true });
      document.addEventListener("click", onClick);

      foodBurst = (count) => {
        for (let i = 0; i < count; i++) {
          const t = setTimeout(() => {
            timers.delete(t);
            const f = makeFood(Math.random() * canvas.width, canvas.height + 30);
            f.vy = Math.random() * 0.6 + 0.9;
            f.size = Math.random() * 10 + 24;
            f.wAmp = Math.random() * 0.8 + 0.3;
            f.rotSpeed = (Math.random() - 0.5) * 0.004;
            f.maxLife = Math.ceil((canvas.height + 120) / f.vy);
            food.push(f);
            if (food.length > 30) food.shift();
          }, i * 220);
          timers.add(t);
        }
      };

      cleanups.push(() => {
        cancelAnimationFrame(raf);
        timers.forEach(clearTimeout);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("click", onClick);
      });
    }

    // ── Jiko Mode ──────────────────────────────────────────────
    let typed = "";
    let taps = 0;
    let tapTimer: ReturnType<typeof setTimeout> | undefined;
    let toastTimer: ReturnType<typeof setTimeout> | undefined;
    let toast: HTMLDivElement | null = null;

    const unlock = () => {
      foodBurst?.(12);
      if (!toast) {
        toast = document.createElement("div");
        toast.className = "jiko-toast";
        toast.setAttribute("role", "status");
        toast.innerHTML =
          "<strong>🔥 Jiko Mode unlocked</strong>" +
          "<span>Karibu jikoni! Mama’s tip: stir your ugali one way only — and never stop.</span>";
        document.body.appendChild(toast);
      }
      toast.classList.remove("show");
      void toast.offsetWidth; // restart the animation
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast?.classList.remove("show"), 5000);
    };

    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.("input, textarea, [contenteditable]")) return;
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) {
        typed = "";
        unlock();
      }
    };
    const onLogoTap = (e: MouseEvent) => {
      if (!(e.target as Element).closest("#heroLogo")) return;
      taps++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => (taps = 0), 1500);
      if (taps >= 5) {
        taps = 0;
        unlock();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onLogoTap);

    console.log("%c🍲 Irio", "font-weight:900;font-size:16px;color:#c7472e", '\nHungry for secrets? Try typing "ugali" on the page.');

    return () => {
      cleanups.forEach((fn) => fn());
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onLogoTap);
      clearTimeout(tapTimer);
      clearTimeout(toastTimer);
      toast?.remove();
    };
  }, []);

  return <canvas id="hero-particles" ref={canvasRef} aria-hidden="true" />;
}
