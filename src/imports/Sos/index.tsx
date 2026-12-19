import svgPaths from "./svg-yjikdyq7yp";
import imgImage3 from "./8d763957ccdcf10406b50be2a10a4f360e99ad0c.png";
import imgImage4 from "./71d4b9b86dc0286fa947e8491ef212c418796bfa.png";

function Battery() {
  return (
    <div className="-translate-y-1/2 absolute h-[13px] right-[28.57px] top-[calc(50%-405.5px)] w-[27.228px]" data-name="Battery">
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
    <div className="-translate-x-1/2 absolute contents left-[calc(56.25%-18.41px)] top-[24px]" data-name="Phone info">
      <div className="[word-break:break-word] absolute flex flex-col font-['Roboto:Medium',sans-serif] font-medium inset-[2.75%_82.34%_95.15%_10.45%] justify-center leading-[0] text-[14px] text-black tracking-[0.14px]" style={{ fontVariationSettings: '"wdth" 100', fontFeatureSettings: '"ss02", "dlig", "lnum", "pnum"' }}>
        <p className="leading-[20px]">9:30</p>
      </div>
      <Battery />
      <div className="-translate-y-1/2 absolute h-[12.1px] right-[calc(12.5%+12.91px)] top-[calc(50%-405.35px)] w-[17.142px]" data-name="Wifi">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1416 12.1002">
          <path d={svgPaths.p16544a00} fill="var(--fill-0, black)" id="Wifi" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute h-[12px] right-[calc(12.5%+37.55px)] top-[calc(50%-405.5px)] w-[19.2px]" data-name="Cellular Connection">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2002 12">
          <path d={svgPaths.pee0c80} fill="var(--fill-0, black)" id="Cellular Connection" />
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[16px] top-[744px]">
      <div className="-translate-x-1/2 absolute bg-[#ffa8ca] h-[48px] left-1/2 rounded-[40px] top-[744px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(12.5%+45.75px)] text-[#3f5932] text-[16px] top-[758px] whitespace-nowrap">I need some help right now</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[16px] top-[800px]">
      <div className="-translate-x-1/2 absolute bg-white border border-[#3f5932] border-solid h-[48px] left-1/2 rounded-[40px] top-[800px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[normal] left-[calc(12.5%+40.75px)] text-[#3f5932] text-[16px] top-[814px] whitespace-nowrap">I just need a moment. I’m OK</p>
    </div>
  );
}

export default function Sos() {
  return (
    <div className="bg-[#fff5eb] relative size-full" data-name="SOS">
      <div className="-translate-x-1/2 absolute h-[743px] left-1/2 top-[65px] w-[198px]">
        <div className="absolute inset-[-13.46%_-50.51%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 398 943">
            <g filter="url(#filter0_f_62_330)" id="Ellipse 1">
              <ellipse cx="199" cy="471.5" fill="var(--fill-0, #FF88A9)" fillOpacity="0.25" rx="99" ry="371.5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="943" id="filter0_f_62_330" width="398" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_62_330" stdDeviation="50" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(12.5%+150.75px)] not-italic text-[14px] text-black text-center top-[497px] w-[276px]">What you’re feeling is real. You are not alone. You don’t have to hold this by yourself right now.</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium_Italic',sans-serif] font-medium italic leading-[0] left-[calc(50%+0.5px)] text-[0px] text-black text-center top-[392px] w-[301px]">
        <span className="font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] text-[24px]">You did the right thing.</span>
        <span className="leading-[normal] text-[20px]">{` `}</span>
      </p>
      <PhoneInfo />
      <Group />
      <Group1 />
      <div className="absolute flex items-center justify-center left-[calc(25%+30.5px)] size-[230.468px] top-[87px]">
        <div className="flex-none rotate-[-32.3deg]">
          <div className="relative size-[167.053px]" data-name="image 3">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
          </div>
        </div>
      </div>
      <div className="absolute left-[calc(25%+30.5px)] size-[141px] top-[228px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[normal] left-[calc(12.5%+151.25px)] text-[#e36d9b] text-[20px] text-center top-[424px] w-[225px]">reaching out matters.</p>
    </div>
  );
}