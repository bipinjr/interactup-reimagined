import { useEffect, useRef } from "react";

type Seat = { x: number; y: number; r: number; phase: number; row: number };

/**
 * An audience of ~6,000 seats seen from the stage. A spotlight follows the
 * pointer (or roams on its own) and lights up the members under it.
 */
export default function StageCanvas({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    let W = 0, H = 0, dpr = 1;
    let seats: Seat[] = [];
    let raf = 0;
    let visible = true;
    const target = { x: 0.62, y: 0.62 };
    const spot = { x: 0.62, y: 0.62 };
    let lastMove = -1e9;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seats = [];
      const horizon = H * 0.34;
      const goal = W < 640 ? 2600 : 6000;
      // Find a row count that yields about `goal` seats.
      let rows = 40;
      for (let pass = 0; pass < 2; pass++) {
        seats = [];
        for (let i = 0; i < rows; i++) {
          const t = (i + 1) / rows;
          const y = horizon + (H - horizon) * Math.pow(t, 1.55);
          const spacing = 3 + 22 * Math.pow(t, 1.4);
          const curve = 18 * (1 - t);
          const n = Math.ceil((W * 1.2) / spacing);
          const offset = (i % 2) * spacing * 0.5;
          for (let j = 0; j < n; j++) {
            const x = -W * 0.1 + j * spacing + offset;
            const nx = (x / W) * 2 - 1;
            seats.push({ x, y: y - curve * (1 - nx * nx), r: 0.7 + 3.4 * Math.pow(t, 1.3), phase: Math.random() * 6.28, row: t });
          }
        }
        rows = Math.max(16, Math.round(rows * Math.sqrt(goal / seats.length)));
      }
    };

    const draw = (time: number) => {
      const idle = time - lastMove > 2200;
      if (idle && !reduced) {
        const k = time / 1000;
        target.x = 0.5 + 0.32 * Math.sin(k * 0.31) + 0.08 * Math.sin(k * 0.9);
        target.y = 0.66 + 0.16 * Math.sin(k * 0.47 + 1.2);
      }
      spot.x += (target.x - spot.x) * (reduced ? 1 : 0.07);
      spot.y += (target.y - spot.y) * (reduced ? 1 : 0.07);
      const sx = spot.x * W, sy = spot.y * H;

      ctx.fillStyle = "#120c08";
      ctx.fillRect(0, 0, W, H);

      // Light beam from the rig above the stage.
      const beam = ctx.createLinearGradient(W * 0.5, 0, sx, sy);
      beam.addColorStop(0, "rgba(212,168,115,0.10)");
      beam.addColorStop(1, "rgba(212,168,115,0.02)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      const spread = Math.max(W, H) * 0.16;
      ctx.moveTo(W * 0.5 - 10, -10);
      ctx.lineTo(W * 0.5 + 10, -10);
      ctx.lineTo(sx + spread, sy);
      ctx.lineTo(sx - spread, sy);
      ctx.closePath();
      ctx.fill();

      const pool = ctx.createRadialGradient(sx, sy, 0, sx, sy, spread * 1.3);
      pool.addColorStop(0, "rgba(241,214,170,0.16)");
      pool.addColorStop(1, "rgba(241,214,170,0)");
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, W, H);

      const sigma2 = 2 * Math.pow(spread * 0.9, 2);
      const k = time / 1000;
      for (let i = 0; i < seats.length; i++) {
        const s = seats[i];
        const dx = s.x - sx, dy = (s.y - sy) * 1.6;
        const light = Math.exp(-(dx * dx + dy * dy) / sigma2);
        const bob = reduced ? 0 : Math.sin(k * 2 + s.phase) * 0.6 * light;
        const base = 0.1 + 0.12 * s.row;
        const a = Math.min(1, base + light * 0.95);
        if (light > 0.04) {
          const g = Math.round(165 + 55 * light);
          ctx.fillStyle = `rgba(${Math.round(220 + 25 * light)},${g},${Math.round(120 + 60 * light)},${a})`;
        } else {
          ctx.fillStyle = `rgba(142,110,80,${a})`;
        }
        const r = s.r * (1 + light * 0.25);
        ctx.fillRect(s.x - r, s.y - r - bob, r * 2, r * 2);
      }

      // Stage edge vignette.
      const vig = ctx.createLinearGradient(0, 0, 0, H);
      vig.addColorStop(0, "rgba(18,12,8,1)");
      vig.addColorStop(0.3, "rgba(18,12,8,0.2)");
      vig.addColorStop(0.85, "rgba(18,12,8,0)");
      vig.addColorStop(1, "rgba(18,12,8,0.85)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      target.x = (e.clientX - rect.left) / rect.width;
      target.y = Math.max(0.4, (e.clientY - rect.top) / rect.height);
      lastMove = performance.now();
      if (reduced) draw(lastMove);
    };

    build();
    draw(performance.now());
    const ro = new ResizeObserver(() => { build(); if (reduced) draw(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
