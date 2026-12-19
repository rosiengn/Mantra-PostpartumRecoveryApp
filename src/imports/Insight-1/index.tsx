import svgPaths from "./svg-j79ut331mw";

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
    <div className="-translate-x-1/2 absolute h-[18.367px] left-[calc(56.25%-18.41px)] overflow-clip top-[24px] w-[331.428px]" data-name="Phone info">
      <div className="[word-break:break-word] absolute flex flex-col font-['Roboto:Medium',sans-serif] font-medium inset-[0_91.25%_0_0] justify-center leading-[0] text-[14px] text-black tracking-[0.14px]" style={{ fontVariationSettings: '"wdth" 100', fontFeatureSettings: '"ss02", "dlig", "lnum", "pnum"' }}>
        <p className="leading-[20px]">9:30</p>
      </div>
      <Battery />
      <div className="-translate-y-1/2 absolute h-[12.1px] right-[34.59px] top-[calc(50%-1.53px)] w-[17.142px]" data-name="Wifi">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1416 12.1002">
          <path d={svgPaths.p3ea80b00} fill="var(--fill-0, black)" id="Wifi" />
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

function Frame() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[calc(50%+5px)] px-[8px] py-[4px] rounded-[16px] top-[152px]">
      <div aria-hidden className="absolute border border-[#5b9821] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#5b9821] text-[10px] tracking-[0.5px] whitespace-nowrap">Weeks 2-6</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-[#d9d9d9] content-stretch flex items-center justify-center left-[calc(75%+13.5px)] px-[8px] py-[4px] rounded-[16px] top-[152px]">
      <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[10px] text-black tracking-[0.5px] whitespace-nowrap">{`> 6 Weeks`}</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bg-[#ccc] content-stretch flex items-center justify-center left-[16px] px-[8px] py-[4px] rounded-[16px] top-[152px]">
      <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[10px] text-black tracking-[0.5px] whitespace-nowrap">Day 0-1</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-[#ccc] content-stretch flex items-center justify-center left-[calc(25%+9.5px)] px-[8px] py-[4px] rounded-[16px] top-[152px]">
      <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[10px] text-black tracking-[0.5px] whitespace-nowrap">Day 2-7</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[16px] top-[152px]">
      <Frame />
      <Frame3 />
      <div className="absolute h-0 left-[calc(12.5%+23.75px)] top-[165px] w-[32px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 1">
            <line id="Line 1" stroke="var(--stroke-0, black)" strokeDasharray="2 2" x2="32" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[calc(37.5%+19.25px)] top-[165px] w-[32px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 1">
            <line id="Line 1" stroke="var(--stroke-0, black)" strokeDasharray="2 2" x2="32" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame1 />
      <div className="absolute h-0 left-[calc(62.5%+27.75px)] top-[165px] w-[32px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 1">
            <line id="Line 1" stroke="var(--stroke-0, black)" strokeDasharray="2 2" x2="32" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame2 />
    </div>
  );
}

function ForkAndKnifeWithPlate() {
  return (
    <div className="absolute left-[32px] size-[31.422px] top-[568px]" data-name="fork-and-knife-with-plate">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.4219 31.4219">
        <g id="fork-and-knife-with-plate">
          <path d={svgPaths.p173fa300} fill="var(--fill-0, #9C9C9C)" id="Vector" />
          <path d={svgPaths.p13f03600} fill="var(--fill-0, #C8C8C8)" id="Vector_2" />
          <path d={svgPaths.p3fe12600} fill="var(--fill-0, #E0E0E0)" id="Vector_3" />
          <path d={svgPaths.p89d3800} fill="var(--fill-0, #FDFDFD)" id="Vector_4" />
          <path d={svgPaths.pdd6b900} fill="var(--fill-0, #D4D4D4)" id="Vector_5" />
          <path d={svgPaths.pb521680} fill="var(--fill-0, #F6F6F6)" id="Vector_6" />
          <path d={svgPaths.p26e06c80} fill="var(--fill-0, #D5D5D5)" id="Vector_7" />
          <path d={svgPaths.p62d3b00} fill="var(--fill-0, white)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[15px] top-[544px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[120px] left-[15px] rounded-[12px] top-[544px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[32px] not-italic text-[16px] text-black top-[608px] whitespace-nowrap">{`Eat & Drink`}</p>
      <ForkAndKnifeWithPlate />
    </div>
  );
}

function SleepingFace() {
  return (
    <div className="absolute left-[calc(50%+21px)] size-[32px] top-[568px]" data-name="sleeping-face">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="sleeping-face">
          <path d={svgPaths.p17f8f7b0} fill="url(#paint0_radial_125_1186)" id="Vector" />
          <path d={svgPaths.p27cb3c80} fill="var(--fill-0, #EB8F00)" id="Vector_2" />
          <path d={svgPaths.p37e58300} fill="var(--fill-0, #422B0D)" id="Vector_3" />
          <path d={svgPaths.p241c9400} fill="var(--fill-0, #5F7AFF)" id="Vector_4" />
          <path d={svgPaths.p38db4800} fill="var(--fill-0, #422B0D)" id="Vector_5" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(15.9 15.725) scale(14.24)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1186" r="1">
            <stop offset="0.5" stopColor="#FDE030" />
            <stop offset="0.92" stopColor="#F7C02B" />
            <stop offset="1" stopColor="#F4A223" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[calc(50%+4px)] top-[544px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[120px] left-[calc(50%+4px)] rounded-[12px] top-[544px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%+21px)] not-italic text-[16px] text-black top-[608px] whitespace-nowrap">Exercise</p>
      <SleepingFace />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[16px] top-[192px]">
      <div className="absolute bg-[#e7e7e7] h-[248px] left-[16px] rounded-[16px] top-[192px] w-[370px]" />
      <div className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[0] left-[32px] text-[12px] text-black top-[224px] w-[336px] whitespace-pre-wrap">
        <p className="leading-[normal] mb-0">Week 2: Lochia stops. Stitches dissolve. You may feel more yourself physically even if emotionally raw.</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal] mb-0">Week 4: Uterus near pre-pregnancy size. Energy returns in glimpses.</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal]">Week 6: Your 6-week check is the key milestone – clearance for exercise and full activity depends on your individual healing.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal h-[9.9px] leading-[normal] left-[32px] text-[10px] text-black top-[200px] w-[145px]">WHAT TO EXPECT</p>
    </div>
  );
}

function MaterialSymbolsInfoRounded() {
  return (
    <div className="absolute left-[40px] size-[16px] top-[384px]" data-name="material-symbols:info-rounded">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="material-symbols:info-rounded">
          <path d={svgPaths.p2bb65400} fill="var(--fill-0, #E80000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[32px] top-[376px]">
      <div className="absolute bg-[#fff1f1] border border-[red] border-solid h-[48px] left-[32px] rounded-[16px] top-[376px] w-[336px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(12.5%+13.75px)] not-italic text-[#7d7d7d] text-[12px] top-[384px] w-[275px]">Week 2-6 are when postpartum depression most commonly surfaces.</p>
      <MaterialSymbolsInfoRounded />
    </div>
  );
}

function WeuiArrowFilled() {
  return (
    <div className="-translate-y-1/2 absolute h-[24px] left-[calc(87.5%+6.25px)] top-[calc(50%+55px)] w-[12px]" data-name="weui:arrow-filled">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 24">
        <g id="weui:arrow-filled">
          <path clipRule="evenodd" d={svgPaths.p1093a180} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute left-[24px] size-[56px] top-[464px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56 56">
        <g id="Group 39">
          <path d={svgPaths.p17abfa00} fill="var(--fill-0, #7297FD)" fillOpacity="0.2" id="Subtract" />
          <path d={svgPaths.p3258a080} fill="var(--fill-0, #422B0D)" id="Subtract_2" />
        </g>
      </svg>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[24px] top-[464px]">
      <Group />
      <p className="[word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[normal] left-[36px] text-[12px] text-black top-[484px] whitespace-nowrap">3 of 7</p>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[16px] top-[456px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[72px] left-[16px] rounded-[12px] top-[456px] w-[370px]" />
      <WeuiArrowFilled />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[calc(12.5%+37.75px)] not-italic text-[16px] text-black top-[483px] w-[72px]">Checklist</p>
      <Group6 />
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex gap-[10px] h-[32px] isolate items-center justify-center py-[4px] relative shrink-0 w-[56px]" data-name="State layer">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 opacity-0 overflow-clip size-[24px] top-1/2 z-[2]" data-name="Icon">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p1b831700} fill="var(--fill-0, #4A4459)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px] z-[1]" data-name="Icon">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p2687f5c0} fill="var(--fill-0, #49454F)" id="icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IconContainer() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[16px] shrink-0" data-name="Icon container">
      <StateLayer />
    </div>
  );
}

function StateLayer1() {
  return (
    <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[56px]" data-name="State layer">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 opacity-0 overflow-clip size-[24px] top-1/2" data-name="Icon">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p2687f5c0} fill="var(--fill-0, #49454F)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p1b831700} fill="var(--fill-0, #4A4459)" id="icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IconContainer1() {
  return (
    <div className="bg-[#e8def8] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0" data-name="Icon container">
      <StateLayer1 />
    </div>
  );
}

function StateLayer2() {
  return (
    <div className="content-stretch flex gap-[10px] h-[32px] isolate items-center justify-center py-[4px] relative shrink-0 w-[56px]" data-name="State layer">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 opacity-0 overflow-clip size-[24px] top-1/2 z-[2]" data-name="Icon">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p1b831700} fill="var(--fill-0, #4A4459)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px] z-[1]" data-name="Icon">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p2687f5c0} fill="var(--fill-0, #49454F)" id="icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IconContainer2() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[16px] shrink-0" data-name="Icon container">
      <StateLayer2 />
    </div>
  );
}

function StateLayer3() {
  return (
    <div className="content-stretch flex gap-[10px] h-[32px] isolate items-center justify-center py-[4px] relative shrink-0 w-[56px]" data-name="State layer">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 opacity-0 overflow-clip size-[24px] top-1/2 z-[2]" data-name="Icon">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p1b831700} fill="var(--fill-0, #4A4459)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px] z-[1]" data-name="Icon">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p2687f5c0} fill="var(--fill-0, #49454F)" id="icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function IconContainer3() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[16px] shrink-0" data-name="Icon container">
      <StateLayer3 />
    </div>
  );
}

export default function Insight() {
  return (
    <div className="bg-white relative size-full" data-name="Insight">
      <div className="absolute bg-[#d9d9d9] h-[40px] left-[16px] rounded-[20px] top-[96px] w-[189px]" />
      <PhoneInfo />
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[26px] left-[16px] text-[24px] text-black top-[56px] whitespace-nowrap">Insights</p>
      <div className="absolute content-stretch flex h-[32px] items-center justify-center left-[20px] px-[16px] py-[8px] rounded-[16px] top-[100px]" data-name="Text">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Trends</p>
      </div>
      <div className="absolute bg-[#7d7d7d] content-stretch flex h-[32px] items-center justify-center left-[calc(12.5%+48.75px)] px-[16px] py-[8px] rounded-[16px] top-[100px]" data-name="Text">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Stage Guide</p>
      </div>
      <Group2 />
      <Group3 />
      <Group4 />
      <Group5 />
      <Group1 />
      <Group7 />
      <div className="-translate-x-1/2 absolute bg-[#f5f5f5] bottom-[-16px] content-stretch cursor-pointer flex h-[90px] items-center justify-center left-1/2 overflow-clip w-[412px]" data-name="Navigation Bar: Vertical items">
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Nav item 01">
          <div className="flex flex-col items-center size-full">
            <div className="content-stretch flex flex-col gap-[4px] items-center py-[6px] relative size-full">
              <IconContainer />
              <p className="[word-break:break-word] font-['Roboto:Medium',sans-serif] font-medium leading-[16px] min-w-full relative shrink-0 text-[#49454f] text-[12px] text-center tracking-[0.5px] w-[min-content]" style={{ fontVariationSettings: '"wdth" 100' }}>
                Home
              </p>
            </div>
          </div>
        </div>
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Nav item 02">
          <div className="flex flex-col items-center size-full">
            <div className="content-stretch flex flex-col gap-[4px] items-center py-[6px] relative size-full">
              <IconContainer1 />
              <p className="[word-break:break-word] font-['Roboto:Medium',sans-serif] font-medium leading-[16px] min-w-full relative shrink-0 text-[#625b71] text-[12px] text-center tracking-[0.5px] w-[min-content]" style={{ fontVariationSettings: '"wdth" 100' }}>
                Insights
              </p>
            </div>
          </div>
        </div>
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Nav item 03">
          <div className="flex flex-col items-center size-full">
            <div className="content-stretch flex flex-col gap-[4px] items-center py-[6px] relative size-full">
              <IconContainer2 />
              <p className="[word-break:break-word] font-['Roboto:Medium',sans-serif] font-medium leading-[16px] min-w-full relative shrink-0 text-[#49454f] text-[12px] text-center tracking-[0.5px] w-[min-content]" style={{ fontVariationSettings: '"wdth" 100' }}>
                Doctor Prep
              </p>
            </div>
          </div>
        </div>
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Nav item 04">
          <div className="flex flex-col items-center size-full">
            <div className="content-stretch flex flex-col gap-[4px] items-center py-[6px] relative size-full">
              <IconContainer3 />
              <p className="[word-break:break-word] font-['Roboto:Medium',sans-serif] font-medium leading-[16px] min-w-full relative shrink-0 text-[#49454f] text-[12px] text-center tracking-[0.5px] w-[min-content]" style={{ fontVariationSettings: '"wdth" 100' }}>
                Community
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}