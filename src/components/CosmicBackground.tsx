"use client";
import { useEffect, useRef } from "react";

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // Stars
    const stars: { x: number; y: number; r: number; a: number; speed: number; twinkleSpeed: number; phase: number }[] = [];
    for (let i = 0; i < 300; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.5,
        a: Math.random(),
        speed: Math.random() * 0.5 + 0.1,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Red energy particles
    const particles: { x: number; y: number; r: number; vx: number; vy: number; a: number; life: number; maxLife: number }[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 3 + 1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        a: Math.random() * 0.5 + 0.1,
        life: 0,
        maxLife: Math.random() * 500 + 200,
      });
    }

    // Shooting stars
    const shootingStars: { x: number; y: number; len: number; speed: number; a: number; active: boolean; angle: number }[] = [];
    for (let i = 0; i < 3; i++) {
      shootingStars.push({
        x: -100,
        y: -100,
        len: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 6,
        a: 0,
        active: false,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
      });
    }

    let time = 0;
    let nextShootingStar = Math.random() * 200 + 100;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const animate = () => {
      time++;
      ctx.clearRect(0, 0, w, h);

      // Draw nebula/galaxy glow
      const grd1 = ctx.createRadialGradient(w * 0.2, h * 0.4, 0, w * 0.2, h * 0.4, w * 0.4);
      grd1.addColorStop(0, `rgba(139, 0, 0, ${0.05 + Math.sin(time * 0.005) * 0.02})`);
      grd1.addColorStop(1, "transparent");
      ctx.fillStyle = grd1;
      ctx.fillRect(0, 0, w, h);

      const grd2 = ctx.createRadialGradient(w * 0.8, h * 0.3, 0, w * 0.8, h * 0.3, w * 0.3);
      grd2.addColorStop(0, `rgba(255, 0, 60, ${0.03 + Math.sin(time * 0.007 + 1) * 0.015})`);
      grd2.addColorStop(1, "transparent");
      ctx.fillStyle = grd2;
      ctx.fillRect(0, 0, w, h);

      const grd3 = ctx.createRadialGradient(w * 0.5, h * 0.8, 0, w * 0.5, h * 0.8, w * 0.35);
      grd3.addColorStop(0, `rgba(139, 0, 0, ${0.04 + Math.sin(time * 0.003 + 2) * 0.02})`);
      grd3.addColorStop(1, "transparent");
      ctx.fillStyle = grd3;
      ctx.fillRect(0, 0, w, h);

      // Draw stars
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.phase) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.a * twinkle})`;
        ctx.fill();

        // Star glow
        if (star.r > 1) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${star.a * twinkle * 0.1})`;
          ctx.fill();
        }

        star.y += star.speed * 0.1;
        if (star.y > h) {
          star.y = 0;
          star.x = Math.random() * w;
        }
      });

      // Draw red particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        if (p.life > p.maxLife || p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
          p.x = Math.random() * w;
          p.y = Math.random() * h;
          p.life = 0;
        }

        const lifeRatio = 1 - p.life / p.maxLife;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * lifeRatio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 0, 60, ${p.a * lifeRatio})`;
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3 * lifeRatio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 0, 60, ${p.a * lifeRatio * 0.2})`;
        ctx.fill();
      });

      // Shooting stars
      nextShootingStar--;
      if (nextShootingStar <= 0) {
        const inactive = shootingStars.find((s) => !s.active);
        if (inactive) {
          inactive.x = Math.random() * w * 0.5;
          inactive.y = Math.random() * h * 0.3;
          inactive.active = true;
          inactive.a = 1;
        }
        nextShootingStar = Math.random() * 300 + 150;
      }

      shootingStars.forEach((s) => {
        if (!s.active) return;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        const tailX = s.x - Math.cos(s.angle) * s.len;
        const tailY = s.y - Math.sin(s.angle) * s.len;
        const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${s.a})`);
        gradient.addColorStop(0.3, `rgba(255, 0, 60, ${s.a * 0.6})`);
        gradient.addColorStop(1, "transparent");
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Head glow
        ctx.beginPath();
        ctx.arc(s.x, s.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
        ctx.fill();

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        if (s.x > w + 100 || s.y > h + 100) {
          s.active = false;
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: "#050505" }}
    />
  );
}
