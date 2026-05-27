"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    // smooth follow (3D fake depth)
    const animate = () => {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;

      cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;

      requestAnimationFrame(animate);
    };
    animate();

    // mouse move
    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", move);

    // 🌸 MAGNETIC EFFECT
    const addMagnet = (el: HTMLElement) => {
      el.addEventListener("mousemove", (e: any) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);

        el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });

      el.addEventListener("mouseleave", () => {
        el.style.transform = "translate(0,0)";
      });
    };

    document.querySelectorAll("button, a").forEach((el) => {
      addMagnet(el as HTMLElement);
    });

    // 🌸 RIPPLE CLICK EFFECT
    const ripple = (e: MouseEvent) => {
      const div = document.createElement("div");
      div.style.position = "fixed";
      div.style.left = `${e.clientX}px`;
      div.style.top = `${e.clientY}px`;
      div.style.width = "10px";
      div.style.height = "10px";
      div.style.borderRadius = "50%";
      div.style.background = "rgba(200,162,200,0.5)";
      div.style.transform = "translate(-50%, -50%)";
      div.style.pointerEvents = "none";
      div.style.zIndex = "99998";
      div.style.animation = "ripple 0.6s ease-out forwards";

      document.body.appendChild(div);

      setTimeout(() => div.remove(), 600);
    };

    window.addEventListener("click", ripple);

    // 🌸 SOUND HOVER (subtle)
    const audio = new Audio(
      "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3"
    );
    audio.volume = 0.05;

    document.querySelectorAll("button, a").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      });
    });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("click", ripple);
    };
  }, []);

  return (
    <>
      {/* MAIN CURSOR */}
      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "#C8A2C8",
          pointerEvents: "none",
          zIndex: 99999,
          boxShadow:
            "0 0 20px rgba(200,162,200,0.8), 0 0 40px rgba(200,162,200,0.3)",
          transition: "transform 0.05s linear",
          mixBlendMode: "difference",
        }}
      />

      {/* CSS ANIMATIONS */}
      <style>{`
        body {
          cursor: none;
        }

        @keyframes ripple {
          from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(20);
          }
        }

        button, a {
          transition: transform 0.3s ease;
        }
      `}</style>
    </>
  );
}