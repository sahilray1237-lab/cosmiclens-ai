"use client";
import { useEffect, useRef } from "react";

export function useMouseTrail() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    document.body.appendChild(cursor);
    cursorRef.current = cursor;

    const dot = document.createElement("div");
    dot.className = "custom-cursor-dot";
    document.body.appendChild(dot);
    dotRef.current = dot;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let particleCount = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX - 3 + "px";
      dot.style.top = mouseY - 3 + "px";

      particleCount++;
      if (particleCount % 3 === 0) {
        createParticle(mouseX, mouseY);
      }
    };

    const createParticle = (x: number, y: number) => {
      const particle = document.createElement("div");
      particle.className = "particle-trail";
      particle.style.left = x + (Math.random() - 0.5) * 10 + "px";
      particle.style.top = y + (Math.random() - 0.5) * 10 + "px";
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 800);
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      cursor.style.left = cursorX - 10 + "px";
      cursor.style.top = cursorY - 10 + "px";
      requestAnimationFrame(animate);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.dataset.hover
      ) {
        cursor.classList.add("hovering");
      }
    };

    const onMouseOut = () => {
      cursor.classList.remove("hovering");
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    animate();

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      cursor.remove();
      dot.remove();
    };
  }, []);
}
