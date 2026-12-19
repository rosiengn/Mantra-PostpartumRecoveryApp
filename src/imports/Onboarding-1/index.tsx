import svgPaths from "./svg-6tr4g4o2z1";
import img94 from "./285edbb85128eb33d632554b5950bffbd7d3d13b.png";

function Group() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%-0.5px)] top-[675px]">
      <div className="-translate-x-1/2 absolute bg-[#ffa8ca] h-[48px] left-[calc(50%-0.5px)] rounded-[40px] top-[675px] w-[291px]" />
      <p className="[word-break:break-word] absolute font-semibold leading-[normal] left-[117px] text-[#3f5932] text-[16px] top-[689px] whitespace-nowrap" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}>Let’s go to your space</p>
    </div>
  );
}

export default function Onboarding() {
  return (
    <div className="relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(224, 237, 199) 0%, rgb(224, 237, 199) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Onboarding">
      <div className="-translate-x-1/2 absolute h-[883px] left-1/2 top-0 w-[402px]">
        <div className="absolute inset-[-11.33%_-24.88%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 602 1083">
            <g filter="url(#filter0_f_1_792)" id="Ellipse 1">
              <ellipse cx="301" cy="541.5" fill="url(#paint0_radial_1_792)" rx="201" ry="441.5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1083" id="filter0_f_1_792" width="602" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_1_792" stdDeviation="50" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="translate(301 541.5) rotate(90) scale(441.5 201)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_792" r="1">
                <stop stopColor="#FFA0B9" />
                <stop offset="0.595737" stopColor="#FEE0E8" stopOpacity="0.8" />
                <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[269px] top-[413px] w-[18px]">
        <div className="absolute inset-[-2.89px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 5.7735">
            <path d={svgPaths.p31feee00} fill="var(--stroke-0, #3F5932)" id="Arrow 1" />
          </svg>
        </div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold leading-[normal] left-[calc(50%-0.5px)] text-[#274418] text-[14px] text-center top-[249px] w-[353px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}>Your space is ready</p>
      <div className="absolute flex items-center justify-center left-[48px] size-[305.78px] top-[227px]">
        <div className="flex-none rotate-[13.35deg]">
          <div className="relative size-[253.997px]" data-name="9 4">
            <img alt="" className="absolute backdrop-blur-[2px] inset-0 max-w-none object-cover pointer-events-none size-full" src={img94} />
          </div>
        </div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-medium italic leading-[normal] left-[calc(50%+0.5px)] text-[#3f5932] text-[20px] text-center top-[514px] w-[181px]" style={{ fontFamily: "'Inter:Medium Italic', sans-serif" }}>You matter here. You always did.</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-normal leading-[normal] left-1/2 text-[14px] text-black text-center top-[586px] w-[276px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>Even two minutes for yourself today is a beautiful start.</p>
      <Group />
    </div>
  );
}