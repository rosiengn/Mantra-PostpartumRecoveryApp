import { useEffect, useRef, useState } from "react";

const STAGE_W = 402;
const STAGE_H = 883;

/**
 * Scales a fixed 402x883 design "stage" to fit the available viewport while
 * keeping the iPhone aspect ratio. Everything rendered inside `children`
 * lives in the original Figma coordinate space.
 */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      const pad = 24;
      const s = Math.min(
        (width - pad) / STAGE_W,
        (height - pad) / STAGE_H,
        1.15,
      );
      setScale(s > 0 ? s : 1);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="size-full flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 30%, #f3e2e8 0%, #d9e3c2 70%)",
      }}
    >
      <div
        style={{
          width: STAGE_W * scale,
          height: STAGE_H * scale,
        }}
      >
        <div
          className="relative origin-top-left overflow-hidden rounded-[44px] bg-[#e0edc7] shadow-[0_24px_70px_rgba(63,89,50,0.35)] ring-1 ring-black/5"
          style={{
            width: STAGE_W,
            height: STAGE_H,
            transform: `scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
