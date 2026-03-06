import { useEffect, useRef } from "react";
import { useUiStore } from "../../../store/ui.store.js";

const POINTS = [
  { x: 0.12, y: 0.18, label: "ABJ-001", critical: true },
  { x: 0.78, y: 0.12, label: "ABJ-002", critical: false },
  { x: 0.88, y: 0.52, label: "ABJ-003", critical: false },
  { x: 0.08, y: 0.68, label: "ABJ-004", critical: true },
  { x: 0.52, y: 0.82, label: "ABJ-005", critical: false },
  { x: 0.92, y: 0.78, label: "ABJ-006", critical: true },
  { x: 0.33, y: 0.32, label: "ABJ-007", critical: false },
  { x: 0.68, y: 0.38, label: "ABJ-008", critical: false },
  { x: 0.22, y: 0.88, label: "ABJ-009", critical: false },
  { x: 0.58, y: 0.22, label: "ABJ-010", critical: true },
  { x: 0.82, y: 0.88, label: "ABJ-011", critical: false },
  { x: 0.42, y: 0.58, label: "ABJ-012", critical: false },
];

export default function RadarBackground() {
  const canvasRef = useRef(null);
  const { theme } = useUiStore();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let angle = 0;
    let raf;

    const isLight = theme === "light";

    // Couleurs selon le theme
    const C = {
      grid: isLight ? "rgba(6,182,212,0.12)" : "rgba(6,182,212,0.08)",
      circle: isLight ? "rgba(6,182,212,0.15)" : "rgba(6,182,212,0.12)",
      sweep: isLight ? "rgba(6,182,212,0.08)" : "rgba(6,182,212,0.12)",
      line: isLight ? "rgba(6,182,212,0.3)" : "rgba(6,182,212,0.4)",
      red: "#E63329",
      green: "#4ADE80",
      cyan: "#06B6D4",
      label: isLight ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.4)",
    };

    const waves = POINTS.map((p) => ({
      ...p,
      waves: [],
      nextWave: Math.random() * 4000,
    }));

    let lastTime = 0;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function draw(ts) {
      const dt = ts - lastTime;
      lastTime = ts;
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;
      const R = Math.min(W, H) * 0.65;

      ctx.clearRect(0, 0, W, H);

      // Grille
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Cercles
      for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (R * i) / 5, 0, Math.PI * 2);
        ctx.strokeStyle = C.circle;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Radiales
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.strokeStyle = C.circle;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Balayage
      angle += 0.006;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      const sweep = ctx.createLinearGradient(0, 0, R, 0);
      sweep.addColorStop(0, C.sweep);
      sweep.addColorStop(0.7, "rgba(6,182,212,0.02)");
      sweep.addColorStop(1, "rgba(6,182,212,0)");
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, R, -0.5, 0);
      ctx.closePath();
      ctx.fillStyle = sweep;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(R, 0);
      ctx.strokeStyle = C.line;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // Points et ondes
      waves.forEach((p) => {
        const px = p.x * W;
        const py = p.y * H;

        p.nextWave -= dt;
        if (p.nextWave <= 0) {
          p.waves.push({ r: 0, alpha: 0.6 });
          p.nextWave = 2500 + Math.random() * 3500;
        }

        p.waves = p.waves.filter((w) => w.alpha > 0.01);
        p.waves.forEach((w) => {
          w.r += 0.25;
          w.alpha -= 0.005;
          ctx.beginPath();
          ctx.arc(px, py, w.r, 0, Math.PI * 2);
          ctx.strokeStyle = p.critical
            ? `rgba(230,51,41,${w.alpha * 0.6})`
            : `rgba(74,222,128,${w.alpha * 0.6})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        // Point
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = p.critical ? C.red : C.green;
        ctx.fill();

        // Halo
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fillStyle = p.critical
          ? "rgba(230,51,41,0.1)"
          : "rgba(74,222,128,0.1)";
        ctx.fill();

        // Label
        ctx.fillStyle = C.label;
        ctx.font = "10px monospace";
        ctx.fillText(p.label, px + 9, py - 4);
      });

      // Centre
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = C.cyan;
      ctx.fill();

      const pulse = Math.sin(ts * 0.003) * 0.3 + 0.7;
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(6,182,212,${pulse * 0.35})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ opacity: theme === "light" ? 0.7 : 0.85 }}
    />
  );
}
