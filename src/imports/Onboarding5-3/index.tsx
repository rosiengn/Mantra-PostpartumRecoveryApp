import svgPaths from "./svg-1i05oxjysf";
import img121 from "./4fb9fe2cfa5ddf763e563554aab8fa1ddbf9b7a6.png";
import img101 from "./58749777cca62d8ec3dbbfea162874d36824a4dc.png";

function Frame() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[6.375px] items-center left-1/2 top-[87px]">
      <div className="bg-[#ff95b4] h-[6px] relative rounded-[6.375px] shrink-0 w-[56px]" />
      <div className="bg-[#ff95b4] h-[6px] relative rounded-[6.375px] shrink-0 w-[56px]" />
      <div className="bg-[#ff95b4] h-[6px] relative rounded-[6.375px] shrink-0 w-[56px]" />
      <div className="bg-[#ff95b4] h-[6px] relative rounded-[6.375px] shrink-0 w-[56px]" />
      <div className="bg-[#c9c9c9] h-[6px] relative rounded-[6.375px] shrink-0 w-[56px]" />
      <div className="bg-[#c9c9c9] h-[6px] relative rounded-[6.375px] shrink-0 w-[56px]" />
    </div>
  );
}

function Battery() {
  return (
    <div className="-translate-y-1/2 absolute h-[13px] right-0 top-[calc(50%-1.68px)] w-[27.228px]" data-name="Battery">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.228 13">
        <g id="Battery">
          <rect fill="var(--fill-0, black)" height="13" id="Border" opacity="0.35" rx="4.3" width="25" />
          <path d={svgPaths.p31fe7800} fill="var(--fill-0, black)" id="Cap" opacity="0.4" />
          <rect fill="var(--fill-0, black)" height="9" id="Capacity" rx="2.5" width="21" x="1.79999" y="1.99994" />
        </g>
      </svg>
    </div>
  );
}

function PhoneInfo() {
  return (
    <div className="-translate-x-1/2 absolute h-[18.367px] left-[calc(56.25%-18.41px)] overflow-clip top-[24px] w-[331.429px]" data-name="Phone info">
      <div className="[word-break:break-word] absolute flex flex-col font-medium inset-[0_91.25%_0_0] justify-center leading-[0] text-[14px] text-black tracking-[0.14px]" style={{ fontFamily: "'Roboto:Medium', sans-serif",  fontVariationSettings: '"wdth" 100', fontFeatureSettings: '"ss02", "dlig", "lnum", "pnum"' }}>
        <p className="leading-[20px]">9:30</p>
      </div>
      <Battery />
      <div className="-translate-y-1/2 absolute h-[12.1px] right-[34.59px] top-[calc(50%-1.53px)] w-[17.142px]" data-name="Wifi">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1416 12.1002">
          <path d={svgPaths.p274bee80} fill="var(--fill-0, black)" id="Wifi" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute h-[12px] right-[59.23px] top-[calc(50%-1.68px)] w-[19.2px]" data-name="Cellular Connection">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2002 12">
          <path d={svgPaths.pee0c80} fill="var(--fill-0, black)" id="Cellular Connection" />
        </svg>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[16px] top-[784px]">
      <div className="-translate-x-1/2 absolute border-[#778538] border-[1.5px] border-solid h-[48px] left-[calc(25%+6px)] rounded-[35px] top-[784px] w-[181px]" />
      <p className="[word-break:break-word] absolute font-bold leading-[normal] left-[calc(12.5%+37.75px)] text-[16px] text-[transparent] top-[798px] whitespace-nowrap" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>Back</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[calc(50%+7px)] top-[784px]">
      <div className="-translate-x-1/2 absolute bg-[#ffa8ca] h-[48px] left-[calc(75%-3px)] rounded-[40px] top-[784px] w-[181px]" />
      <p className="[word-break:break-word] absolute font-bold leading-[normal] left-[calc(62.5%+26.75px)] text-[#3f5932] text-[16px] top-[798px] whitespace-nowrap" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>Done</p>
    </div>
  );
}

function IcRoundPlus() {
  return (
    <div className="absolute left-[calc(25%+18.5px)] size-[22.905px] top-[369px]" data-name="ic:round-plus">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.9047 22.9047">
        <g id="ic:round-plus">
          <path d={svgPaths.p16cf1480} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[32px] top-[360px]">
      <div className="absolute bg-[#3f5932] h-[40px] left-[32px] rounded-[16px] top-[360px] w-[337px]" />
      <p className="[word-break:break-word] absolute font-normal leading-[normal] left-[calc(25%+46.5px)] not-italic text-[16px] text-white top-[371px] w-[115px]" style={{ fontFamily: "'Inter:Regular', sans-serif" }}>Add someone</p>
      <IcRoundPlus />
    </div>
  );
}

function Locked() {
  return (
    <div className="absolute left-[51px] size-[20px] top-[262px]" data-name="locked">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_834)" id="locked">
          <path d={svgPaths.p3a59cd80} fill="var(--fill-0, #AAB8C2)" id="Vector" />
          <path d={svgPaths.p355ab900} fill="var(--fill-0, #FFAC33)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_834">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[45px] top-[256px]">
      <div className="absolute bg-[#3f5932] left-[45px] rounded-[8px] size-[32px] top-[256px]" />
      <Locked />
    </div>
  );
}

export default function Onboarding() {
  return (
    <div className="bg-[#e2ecca] relative size-full" data-name="Onboarding_5">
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
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(242,255,241,0.5)] h-[635px] left-1/2 rounded-[20px] top-[calc(50%+7.5px)] w-[370px]" />
      <p className="[word-break:break-word] absolute italic leading-[normal] left-[25px] text-[#3f5932] text-[16px] top-[178px] w-[316px]" style={{ fontFamily: "’Lato:Medium Italic’, sans-serif" }}>Add anyone you’d like to keep in the loop. This is totally optional.</p>
      <Frame />
      <PhoneInfo />
      <Group3 />
      <Group />
      <div className="absolute bg-[#fffbf6] border border-[#3f5932] border-solid h-[96px] left-[32px] rounded-[16px] top-[240px] w-[337px]" />
      <div className="[word-break:break-word] absolute font-normal leading-[0] left-[calc(12.5%+35.75px)] not-italic text-[14px] text-black top-[256px] w-[272px] whitespace-pre-wrap">
        <p className="mb-0">
          <span className="font-bold leading-[24px]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>Your privacy is protected.</span>
          <span className="font-normal leading-[24px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>{` `}</span>
        </p>
        <p className="">
          <span className="leading-[24px]">They see only what you choose to share,</span>
          <span className="leading-[normal]">{` never your raw checkins.`}</span>
        </p>
      </div>
      <Group1 />
      <Group2 />
      <div className="absolute flex items-center justify-center left-[calc(75%+10.5px)] size-[141.125px] top-[71px]">
        <div className="flex-none rotate-[-68.3deg]">
          <div className="relative size-[108.654px]" data-name="12 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img121} />
          </div>
        </div>
      </div>
      <div className="absolute left-[-74px] size-[176px] top-[514px]" data-name="10 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img101} />
      </div>
      <p className="[word-break:break-word] absolute font-bold leading-[normal] left-[25px] text-black text-[18px] top-[152px] w-[320px]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>Who’s in your corner?</p>
    </div>
  );
}