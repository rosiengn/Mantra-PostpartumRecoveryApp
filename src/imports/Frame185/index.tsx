import svgPaths from "./svg-zzouxvf9fo";

function Group() {
  return (
    <div className="absolute left-[27px] size-[36px] top-[62px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Group 39">
          <circle cx="18" cy="18" fill="var(--fill-0, #FFEEF4)" id="Ellipse 5" r="18" />
        </g>
      </svg>
    </div>
  );
}

function StreamlineBlockHealthMedicines() {
  return (
    <div className="absolute left-[37px] size-[16px] top-[72px]" data-name="streamline-block:health-medicines">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_1090)" id="streamline-block:health-medicines">
          <path d={svgPaths.p1a025a80} fill="var(--fill-0, #FFA8CA)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_1090">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <div className="absolute h-[133px] left-0 rounded-[16px] shadow-[0px_1px_6.3px_0px_rgba(71,22,22,0.25)] top-0 w-[370px]" style={{ backgroundImage: "linear-gradient(104.95deg, rgb(245, 233, 255) 0.7663%, rgb(248, 241, 240) 100%)" }} />
      <div className="absolute bg-[#fdfbf7] border border-[#cba9df] border-solid h-[70px] left-[14px] rounded-[8px] top-[45px] w-[341px]" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Quicksand:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[78px] text-[#646464] text-[14px] top-[68px] tracking-[0.14px] whitespace-nowrap" style={{ fontFeatureSettings: '"dlig", "lnum", "pnum"' }}>
        <p className="leading-[20px]">{`Magnesium `}</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Quicksand:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[243px] text-[#8257b3] text-[14px] top-[78px] tracking-[0.14px] whitespace-nowrap" style={{ fontFeatureSettings: '"dlig", "lnum", "pnum"' }}>
        <p className="leading-[20px]">7:00 p.m</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Quicksand:Light',sans-serif] font-light justify-center leading-[0] left-[78px] text-[#646464] text-[14px] top-[88px] tracking-[0.14px] whitespace-nowrap" style={{ fontFeatureSettings: '"dlig", "lnum", "pnum"' }}>
        <p className="leading-[20px]">1 tablet</p>
      </div>
      <Group />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Quicksand:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[17px] text-[16px] text-black top-[28px] tracking-[0.16px] whitespace-nowrap" style={{ fontFeatureSettings: '"dlig", "lnum", "pnum"' }}>
        <p className="leading-[20px]">Gentle reminder</p>
      </div>
      <StreamlineBlockHealthMedicines />
      <div className="absolute inset-[52.63%_7.03%_33.08%_83.51%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 19">
          <path d={svgPaths.p1512980} fill="var(--fill-0, #8257B3)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}