import { motion } from "motion/react";

import svgPaths from "../../imports/Onboarding/svg-fmu7dh5s3x";
import img71 from "../../imports/Onboarding/a75e7ad85e260ce38edd0371702ba9f23c6931d0.png";
import img31 from "../../imports/Onboarding/a29f3ceeefe5db74b080531ae633361b254ac468.png";
import img81 from "../../imports/Onboarding/6c6831154e60d0d2d12b6059b48ccf39409ea669.png";
import img41 from "../../imports/Onboarding/5a6953a403f9db9a1775d808fb70096862dc8dbf.png";
import img93 from "../../imports/Onboarding/285edbb85128eb33d632554b5950bffbd7d3d13b.png";

/**
 * A single decorative lily cluster that blooms in on mount, then drifts.
 *
 * - Outer layer: a one-time "bloom" — starts as a tightly-closed, dim bud
 *   (scaled down + rotated, growing from its base) and unfurls into the full
 *   open flower with a soft natural ease-out (no bounce/snap). Staggered per
 *   cluster so the petals open in sequence.
 * - Inner layer: a slow, looping ambient float (vertical drift + slight sway +
 *   opacity breathing) that begins after the bloom, so the screen stays alive.
 */
function FloatingLily({
  children,
  duration,
  delay,
  drift,
  sway,
}: {
  children: React.ReactNode;
  duration: number;
  delay: number;
  drift: number;
  sway: number;
}) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none"
      style={{ transformOrigin: "50% 85%" }}
      initial={{ scale: 0.12, rotate: -10, opacity: 0, filter: "brightness(0.8)" }}
      animate={{ scale: 1, rotate: 0, opacity: 1, filter: "brightness(1.08)" }}
      transition={{ duration: 1.7, delay, ease: [0.16, 0.62, 0.23, 1] }}
    >
      <motion.div
        animate={{
          y: [0, -drift, 0, drift * 0.5, 0],
          x: [0, sway, 0, -sway * 0.6, 0],
          opacity: [1, 0.94, 1, 0.97, 1],
        }}
        transition={{
          duration,
          delay: delay + 1.7,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Refined welcome / splash composition.
 *
 * Recomposed from the Onboarding Figma import so we can (a) optically center
 * the "Mantra" title relative to the card, (b) apply a consistent 2-font system
 * (Fraunces-style serif for the title, Quicksand sans for everything else), and
 * (c) animate the decorative lilies — none of which is possible by rendering the
 * static import verbatim. All imported assets (SVG paths + lily images) are reused.
 */
export function SplashWelcome() {
  return (
    <div
      className="relative size-full overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgb(224, 237, 199) 0%, rgb(224, 237, 199) 100%)",
      }}
      data-name="Onboarding"
    >
      {/* Soft radial glow behind the card */}
      <div className="-translate-x-1/2 absolute h-[883px] left-1/2 top-0 w-[402px]">
        <div className="absolute inset-[-11.33%_-24.88%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 602 1083"
          >
            <g filter="url(#filter0_f_1_792)" id="Ellipse 1">
              <ellipse
                cx="301"
                cy="541.5"
                fill="url(#paint0_radial_1_792)"
                rx="201"
                ry="441.5"
              />
            </g>
            <defs>
              <filter
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
                height="1083"
                id="filter0_f_1_792"
                width="602"
                x="0"
                y="0"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_1_792" stdDeviation="50" />
              </filter>
              <radialGradient
                cx="0"
                cy="0"
                gradientTransform="translate(301 541.5) rotate(90) scale(441.5 201)"
                gradientUnits="userSpaceOnUse"
                id="paint0_radial_1_792"
                r="1"
              >
                <stop stopColor="#FFA0B9" />
                <stop offset="0.595737" stopColor="#FEE0E8" stopOpacity="0.8" />
                <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* ---- Card ---- */}
      <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-[#778538] border-solid h-[280px] left-1/2 rounded-[35px] top-1/2 w-[319px] backdrop-blur-[12px]" style={{ background: "rgba(253,255,247,0.45)", boxShadow: "0 8px 32px rgba(63,89,50,0.10), inset 0 1px 0 rgba(255,255,255,0.55)" }} />

      {/* ---- Title: optically centered on screen, aligned to the card ---- */}
      <div className="absolute flex justify-center left-0 top-[247px] w-full">
        <p
          className="leading-[normal] not-italic text-[#426e55] text-[66.6px] text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] whitespace-nowrap mx-[0px] my-[32px]"
          style={{
            fontFamily: "'Radon', serif",
            fontWeight: 500,
            letterSpacing: "-0.02em",
            transform: "translateY(-40px)",
          }}
        >Mantra</p>
      </div>

      {/* ---- Body copy ---- */}
      <div
        className="-translate-x-1/2 absolute font-semibold leading-[0] left-1/2 text-[#32581e] text-[14px] text-center top-[321px] w-[353px] whitespace-pre-wrap"
        style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
      >
        <p className="leading-[normal] mb-0">{`We notice. We understand.`}</p>
        <p className="leading-[normal]">{`We help you see patterns.`}</p>
      </div>

      {/* ---- Primary button ---- */}
      <div className="absolute bg-[#ffa8ca] h-[48px] left-[81px] rounded-[35px] top-[389px] w-[240px]" />
      <p
        className="absolute font-bold leading-[normal] left-[141px] text-[#3f5932] text-[13px] top-[405px] whitespace-nowrap"
        style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
      >
        Start Your Journey
      </p>
      <div className="absolute h-0 left-[269px] top-[413px] w-[18px]">
        <div className="absolute inset-[-2.89px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 5.7735">
            <path d={svgPaths.p31feee00} fill="var(--stroke-0, #3F5932)" id="Arrow 1" />
          </svg>
        </div>
      </div>

      {/* ---- Secondary button ---- */}
      <div className="absolute bg-[rgba(255,255,255,0.6)] border-[#778538] border-[1.5px] border-solid h-[48px] left-[81px] rounded-[35px] top-[455px] w-[240px]" />
      <p
        className="absolute font-bold leading-[normal] left-[calc(50%-82px)] text-[#3f5932] text-[13px] top-[471px] whitespace-nowrap"
        style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
      >
        I already have an account
      </p>

      {/* ---- Decorative lilies (top layer): bloom in, then drift ---- */}
      <div className="absolute flex items-center justify-center left-[181px] size-[378.144px] top-[-142px]">
        <FloatingLily duration={9} delay={0} drift={7} sway={5}>
          <div className="flex-none rotate-[21.37deg]">
            <div className="relative size-[291.849px]" data-name="3 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img31} />
            </div>
          </div>
        </FloatingLily>
      </div>

      <div className="absolute flex items-center justify-center left-[226px] size-[256.905px] top-[434px]">
        <FloatingLily duration={8} delay={1.2} drift={6} sway={4}>
          <div className="flex-none rotate-[-9.05deg]">
            <div className="relative size-[224.398px]" data-name="9 3">
              <img alt="" className="absolute backdrop-blur-[2px] inset-0 max-w-none object-cover pointer-events-none size-full" src={img93} />
            </div>
          </div>
        </FloatingLily>
      </div>

      <div className="absolute flex items-center justify-center left-[-71px] size-[200px] top-[273px]">
        <FloatingLily duration={10} delay={0.6} drift={6} sway={4}>
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[200px]" data-name="7 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img71} />
            </div>
          </div>
        </FloatingLily>
      </div>

      <div className="absolute flex items-center justify-center left-[-21px] size-[204.538px] top-[757px]">
        <FloatingLily duration={7.5} delay={1.8} drift={8} sway={5}>
          <div className="flex-none rotate-[-32.13deg]">
            <div className="relative size-[148.354px]" data-name="8 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img81} />
            </div>
          </div>
        </FloatingLily>
      </div>

      <div className="absolute flex h-[272.706px] items-center justify-center left-[-139px] top-[653.02px] w-[272.912px]">
        <FloatingLily duration={9.5} delay={2.4} drift={7} sway={4}>
          <div className="flex-none rotate-[-17.27deg]">
            <div className="h-[217.772px] relative w-[218.086px]" data-name="4 1">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[123.37%] left-0 max-w-none top-0 w-[123.19%]" src={img41} />
              </div>
            </div>
          </div>
        </FloatingLily>
      </div>

      <div className="absolute flex items-center justify-center left-[4px] size-[282.784px] top-[691px]">
        <FloatingLily duration={8.5} delay={0.9} drift={6} sway={5}>
          <div className="flex-none rotate-[46.17deg]">
            <div className="relative size-[200px]" data-name="7 2">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img71} />
            </div>
          </div>
        </FloatingLily>
      </div>
    </div>
  );
}
