import svgPaths from "./svg-qt2jkpebvw";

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
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1416 12.1001">
          <path d={svgPaths.p1c184180} fill="var(--fill-0, black)" id="Wifi" />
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

function Group() {
  return (
    <div className="absolute inset-[8.33%]" data-name="Group">
      <div className="absolute inset-[-3.75%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3333 14.3333">
          <g id="Group">
            <path d={svgPaths.p34e39780} id="Vector" stroke="var(--stroke-0, black)" />
            <path d={svgPaths.p3579fd70} id="Vector_2" opacity="0.5" stroke="var(--stroke-0, black)" strokeLinecap="round" />
            <path d={svgPaths.p33959980} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SolarStarShineLineDuotone() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="solar:star-shine-line-duotone">
      <Group />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[4px] items-center left-[270px] p-[4px] rounded-[16px] top-[20px]">
      <SolarStarShineLineDuotone />
      <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[10px] text-black text-center whitespace-nowrap">See our guide</p>
    </div>
  );
}

function ShareWithTheCommunity() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#ccc] h-[64px] left-1/2 rounded-[16px] top-[752px] w-[370px]" data-name="Share with the community">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[normal] left-[calc(50%-50.5px)] text-[12px] text-black text-center top-[29px] w-[237px]">Rest, nourishment, and gentle movement</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%-97.5px)] text-[10px] text-black text-center top-[16px] whitespace-nowrap">Suggested focus for next week</p>
      <Frame2 />
    </div>
  );
}

function Group25() {
  return (
    <div className="-translate-x-1/2 absolute contents left-1/2 top-[752px]">
      <ShareWithTheCommunity />
    </div>
  );
}

function UilCalendar() {
  return (
    <div className="col-1 ml-0 mt-0 relative row-1 size-[16px]" data-name="uil:calendar">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="uil:calendar">
          <path d={svgPaths.p2bd9f500} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group17() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <p className="[word-break:break-word] col-1 font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] ml-[20px] mt-[2px] relative row-1 text-[10px] text-black text-center whitespace-nowrap">May 12 - May 18</p>
      <UilCalendar />
    </div>
  );
}

function IconamoonArrowDown2Duotone() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="iconamoon:arrow-down-2-duotone">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="iconamoon:arrow-down-2-duotone">
          <path d="M3.5 5L6 7.5L8.5 5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[16px] px-[8px] py-[4px] rounded-[16px] top-[192px]">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Group17 />
      <IconamoonArrowDown2Duotone />
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents left-[calc(75%-9.5px)] top-[196px]">
      <div className="absolute left-[calc(75%-9.5px)] size-[8px] top-[200px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 43" r="4" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[16px] left-[calc(75%+14.5px)] text-[10px] text-black text-center top-[196px] tracking-[0.5px] whitespace-nowrap">Mind</p>
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents left-[calc(87.5%-3.75px)] top-[196px]">
      <div className="absolute left-[calc(87.5%-3.75px)] size-[8px] top-[200px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #5B9821)" fillOpacity="0.3" id="Ellipse 43" r="4" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[16px] left-[calc(87.5%+20.75px)] text-[10px] text-black text-center top-[196px] tracking-[0.5px] whitespace-nowrap">Body</p>
    </div>
  );
}

function FormkitArrowdown() {
  return (
    <div className="absolute h-[12px] left-[48px] top-[661px] w-[7px]" data-name="formkit:arrowdown">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
        <g id="formkit:arrowdown">
          <path d={svgPaths.p1d0eb680} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p39f51880} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents left-[48px] top-[661px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(12.5%+8.75px)] text-[10px] text-black top-[661px] whitespace-nowrap">Decreased</p>
      <FormkitArrowdown />
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents left-[48px] top-[642px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[48px] text-[12px] text-black top-[642px] whitespace-nowrap">Sleep Quality</p>
      <Group20 />
    </div>
  );
}

function CrescentMoon() {
  return (
    <div className="absolute left-[24px] size-[20px] top-[642px]" data-name="crescent-moon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_125_1030)" id="crescent-moon">
          <path d={svgPaths.p15e10500} fill="var(--fill-0, #FFB803)" id="Vector" />
          <path d={svgPaths.p2c830600} fill="var(--fill-0, #FFCA29)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_125_1030">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute contents left-[16px] top-[632px]">
      <div className="absolute bg-[#d9d9d9] h-[96px] left-[16px] rounded-[12px] top-[632px] w-[118px]" />
      <Group21 />
      <div className="absolute h-[17px] left-[24px] top-[685px] w-[101px]">
        <div className="absolute inset-[-1.29%_-0.18%_-2.23%_-0.17%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 101.355 17.5989">
            <path d={svgPaths.p13cc2f80} fill="var(--stroke-0, black)" id="Vector 1" />
          </svg>
        </div>
      </div>
      <CrescentMoon />
    </div>
  );
}

function FormkitArrowdown1() {
  return (
    <div className="absolute h-[12px] left-[calc(37.5%+23.25px)] top-[661px] w-[7px]" data-name="formkit:arrowdown">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
        <g id="formkit:arrowdown">
          <path d={svgPaths.p1d0eb680} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p39f51880} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute contents left-[calc(37.5%+23.25px)] top-[661px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(37.5%+34.25px)] text-[10px] text-black top-[661px] whitespace-nowrap">Slightly lower</p>
      <FormkitArrowdown1 />
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents left-[calc(37.5%+23.25px)] top-[642px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(37.5%+23.25px)] text-[12px] text-black top-[642px] whitespace-nowrap">Energy Level</p>
      <Group26 />
    </div>
  );
}

function HighVoltage() {
  return (
    <div className="absolute left-[calc(37.5%-0.75px)] size-[20px] top-[642px]" data-name="high-voltage">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="high-voltage">
          <path d={svgPaths.p352d5380} fill="var(--fill-0, #FEB804)" id="Vector" />
          <path d={svgPaths.p2d586e00} fill="var(--fill-0, #FFC927)" id="Vector_2" />
          <path d={svgPaths.p2a0f6ac0} fill="var(--fill-0, #FFE567)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute contents left-[calc(25%+41.5px)] top-[632px]">
      <div className="absolute bg-[#d9d9d9] h-[96px] left-[calc(25%+41.5px)] rounded-[12px] top-[632px] w-[118px]" />
      <Group24 />
      <div className="absolute h-[17.5px] left-[calc(37.5%-0.25px)] top-[688px] w-[100.5px]">
        <div className="absolute inset-[-1.99%_-0.5%_-3.95%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 101.086 18.5393">
            <path d={svgPaths.p128d8c0} fill="var(--stroke-0, black)" id="Vector 1" />
          </svg>
        </div>
      </div>
      <HighVoltage />
    </div>
  );
}

function FormkitArrowdown2() {
  return (
    <div className="absolute h-[12px] left-[calc(75%-1.5px)] top-[661px] w-[7px]" data-name="formkit:arrowdown">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
        <g id="formkit:arrowdown">
          <path d={svgPaths.p1d0eb680} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p39f51880} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute contents left-[calc(75%-1.5px)] top-[661px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(75%+9.5px)] text-[10px] text-black top-[661px] whitespace-nowrap">Increased</p>
      <FormkitArrowdown2 />
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents left-[calc(75%-1.5px)] top-[642px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(75%-1.5px)] text-[12px] text-black top-[642px] whitespace-nowrap">Stress Level</p>
      <Group29 />
    </div>
  );
}

function HeartSuit() {
  return (
    <div className="absolute left-[calc(62.5%+24.75px)] size-[20px] top-[642px]" data-name="heart-suit">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="heart-suit">
          <path d={svgPaths.p142a4200} fill="var(--fill-0, #DB0A28)" id="Vector" />
          <path d={svgPaths.p3e8e3c40} fill="var(--fill-0, #FF262E)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute contents left-[calc(62.5%+16.75px)] top-[632px]">
      <div className="absolute bg-[#d9d9d9] h-[96px] left-[calc(62.5%+16.75px)] rounded-[12px] top-[632px] w-[118px]" />
      <Group28 />
      <div className="absolute h-[21px] left-[calc(62.5%+27.25px)] top-[677.5px] w-[98px]">
        <div className="absolute inset-[-1.47%_0_-1.67%_-0.13%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 98.1797 21.6598">
            <path d={svgPaths.p41fc380} fill="var(--stroke-0, black)" id="Vector 1" />
          </svg>
        </div>
      </div>
      <HeartSuit />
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

function Group1() {
  return (
    <div className="absolute left-[38.55px] size-[246.747px] top-[41.12px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 246.747 246.747">
        <g id="Group 70">
          <path d={svgPaths.p3cb46500} id="Polygon 7" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <path d={svgPaths.p17a94d00} id="Polygon 6" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <path d={svgPaths.p32968900} id="Polygon 5" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <path d={svgPaths.p3cdeac00} id="Polygon 4" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <path d={svgPaths.pb9c600} id="Polygon 3" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
        </g>
      </svg>
    </div>
  );
}

function AnxiousFaceWithSweat() {
  return (
    <div className="absolute left-[151.65px] size-[20.562px] top-0" data-name="anxious-face-with-sweat">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5622 20.5622">
        <g id="anxious-face-with-sweat">
          <path d={svgPaths.pc603100} fill="url(#paint0_radial_125_1059)" id="Vector" />
          <path d={svgPaths.p2f9eab00} fill="var(--fill-0, #EB8F00)" id="Vector_2" />
          <path d={svgPaths.pc603100} fill="url(#paint1_linear_125_1059)" id="Vector_3" />
          <path d={svgPaths.p1f05f300} fill="var(--fill-0, #422B0D)" id="Vector_4" />
          <path d={svgPaths.p1c157f00} fill="url(#paint2_radial_125_1059)" id="Vector_5" />
          <path d={svgPaths.p3a9fef00} fill="var(--fill-0, #81D4FA)" id="Vector_6" />
          <path d={svgPaths.pcfa6e00} fill="var(--fill-0, #422B0D)" id="Vector_7" />
          <path d={svgPaths.pdc730c0} fill="var(--fill-0, #896024)" id="Vector_8" />
          <path d={svgPaths.p24bee000} fill="var(--fill-0, #422B0D)" id="Vector_9" />
          <path d={svgPaths.p16d83700} fill="var(--fill-0, #896024)" id="Vector_10" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(10.2169 10.1044) scale(9.15019)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1059" r="1">
            <stop offset="0.5" stopColor="#FDE030" />
            <stop offset="0.92" stopColor="#F7C02B" />
            <stop offset="1" stopColor="#F4A223" />
          </radialGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_125_1059" x1="10.2169" x2="10.2169" y1="19.0843" y2="1.1245">
            <stop offset="0.39" stopColor="#40C0E7" stopOpacity="0" />
            <stop offset="1" stopColor="#5F7AFF" />
          </linearGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(3.30763 10.1119) scale(5.36546 8.2628)" gradientUnits="userSpaceOnUse" id="paint2_radial_125_1059" r="1">
            <stop offset="0.46" stopColor="#29B6F6" />
            <stop offset="1" stopColor="#1E88E5" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents left-[142.22px] top-0">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[142.22px] not-italic text-[10.281px] text-black top-[23.99px] whitespace-nowrap">Anxious</p>
      <AnxiousFaceWithSweat />
    </div>
  );
}

function SleepingFace() {
  return (
    <div className="absolute left-[151.65px] size-[20px] top-[294.73px]" data-name="sleeping-face">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="sleeping-face">
          <path d={svgPaths.p943d300} fill="url(#paint0_radial_125_1013)" id="Vector" />
          <path d={svgPaths.p61dda80} fill="var(--fill-0, #EB8F00)" id="Vector_2" />
          <path d={svgPaths.p51f8000} fill="var(--fill-0, #422B0D)" id="Vector_3" />
          <path d={svgPaths.p301f7a00} fill="var(--fill-0, #5F7AFF)" id="Vector_4" />
          <path d={svgPaths.p39b1ab00} fill="var(--fill-0, #422B0D)" id="Vector_5" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(9.9375 9.82812) scale(8.9)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1013" r="1">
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
    <div className="absolute contents left-[147.36px] top-[294.73px]">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[147.36px] not-italic text-[10.281px] text-black top-[318.71px] whitespace-nowrap">Sleep</p>
      <SleepingFace />
    </div>
  );
}

function GreyHeart() {
  return (
    <div className="absolute left-[51.41px] size-[20.562px] top-[34.27px]" data-name="grey-heart">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5622 20.5622">
        <g id="grey-heart">
          <path d={svgPaths.p1ee7be00} fill="var(--fill-0, #939393)" id="Vector" />
          <path d={svgPaths.paa69400} fill="var(--fill-0, #5C5C5C)" id="Vector_2" />
          <path d={svgPaths.p141bf080} fill="var(--fill-0, #B7B7B7)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents left-[44.55px] top-[34.27px]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[61.05px] not-italic text-[10.281px] text-black text-center top-[58.26px] whitespace-nowrap">Lonely</p>
      <GreyHeart />
    </div>
  );
}

function WaterWave() {
  return (
    <div className="absolute left-[51.41px] size-[20.562px] top-[253.6px]" data-name="water-wave">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5622 20.5622">
        <g id="water-wave">
          <path d={svgPaths.p18330800} fill="url(#paint0_radial_125_996)" id="Vector" />
          <path d={svgPaths.p255f3140} fill="var(--fill-0, #1B6DA4)" id="Vector_2" />
          <path d={svgPaths.p4546e00} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(9.61461 -0.225534) scale(18.2662)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_996" r="1">
            <stop offset="0.423" stopColor="#45D6F0" />
            <stop offset="0.518" stopColor="#41CDE9" />
            <stop offset="0.674" stopColor="#37B4D7" />
            <stop offset="0.87" stopColor="#278BBA" />
            <stop offset="1" stopColor="#1B6DA4" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[27.42px] top-[253.6px]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[61.42px] not-italic text-[10.281px] text-black text-center top-[277.59px] whitespace-nowrap">Overwhelmed</p>
      <WaterWave />
    </div>
  );
}

function FaceInClouds() {
  return (
    <div className="absolute left-[10.28px] size-[20.562px] top-[148.22px]" data-name="face-in-clouds">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5622 20.5622">
        <g clipPath="url(#clip0_125_1092)" id="face-in-clouds">
          <path d={svgPaths.p2c510100} fill="url(#paint0_radial_125_1092)" id="Vector" />
          <path d={svgPaths.p138f780} fill="var(--fill-0, #EB8F00)" id="Vector_2" />
          <path d={svgPaths.p1b255200} fill="var(--fill-0, #422B0D)" id="Vector_3" />
          <path d={svgPaths.p1a67f600} fill="var(--fill-0, #422B0D)" id="Vector_4" />
          <path d={svgPaths.p1a060240} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p12f71f00} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p3aef7600} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p3aef7600} fill="var(--fill-0, #92CBEB)" id="Vector_8" opacity="0.7" />
          <path d={svgPaths.p1a060240} fill="var(--fill-0, #D5EBF5)" id="Vector_9" opacity="0.8" />
          <path d={svgPaths.p2e429100} fill="var(--fill-0, #92CBEB)" id="Vector_10" opacity="0.8" />
          <path d={svgPaths.p2f602500} fill="var(--fill-0, #D5EBF5)" id="Vector_11" opacity="0.8" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(10.4625 9.94471) scale(8.55212)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1092" r="1">
            <stop offset="0.5" stopColor="#FDE030" />
            <stop offset="0.919" stopColor="#F7C02B" />
            <stop offset="1" stopColor="#F4A223" />
          </radialGradient>
          <clipPath id="clip0_125_1092">
            <rect fill="white" height="20.5622" width="20.5622" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-0 top-[148.22px]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[20px] not-italic text-[10.281px] text-black text-center top-[172.21px] whitespace-nowrap">Invisible</p>
      <FaceInClouds />
    </div>
  );
}

function FaceSavoringFood() {
  return (
    <div className="absolute left-[294.73px] size-[20px] top-[148.22px]" data-name="face-savoring-food">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="face-savoring-food">
          <path d={svgPaths.p943d300} fill="url(#paint0_radial_125_1117)" id="Vector" />
          <path d={svgPaths.p20947d00} fill="var(--fill-0, #422B0D)" id="Vector_2" />
          <path d={svgPaths.p61dda80} fill="var(--fill-0, #EB8F00)" id="Vector_3" />
          <path d={svgPaths.p83e5770} fill="var(--fill-0, #422B0D)" id="Vector_4" />
          <path d={svgPaths.p3c01e600} fill="var(--fill-0, #FF4081)" id="Vector_5" />
          <path d={svgPaths.p10925000} fill="var(--fill-0, #AB3F2E)" id="Vector_6" opacity="0.3" />
          <path d={svgPaths.p26132600} fill="var(--fill-0, #FF4081)" id="Vector_7" />
          <path d={svgPaths.p5d89100} fill="var(--fill-0, #AB3F2E)" id="Vector_8" opacity="0.3" />
          <path d={svgPaths.p228f580} fill="var(--fill-0, #FF4081)" id="Vector_9" />
          <path d={svgPaths.p2ab94500} fill="var(--fill-0, #E62B6B)" id="Vector_10" />
          <path d={svgPaths.p1a82c980} fill="var(--fill-0, #AB3F2E)" id="Vector_11" opacity="0.3" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(9.9375 9.82812) scale(8.9)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1117" r="1">
            <stop offset="0.5" stopColor="#FDE030" />
            <stop offset="0.92" stopColor="#F7C02B" />
            <stop offset="1" stopColor="#F4A223" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[283.59px] top-[148.22px]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[304.59px] not-italic text-[10.281px] text-black text-center top-[172.21px] whitespace-nowrap">Appetite</p>
      <FaceSavoringFood />
    </div>
  );
}

function HighVoltage1() {
  return (
    <div className="absolute left-[253.6px] size-[20px] top-[34.27px]" data-name="high-voltage">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="high-voltage">
          <path d={svgPaths.p352d5380} fill="var(--fill-0, #FEB804)" id="Vector" />
          <path d={svgPaths.p2d586e00} fill="var(--fill-0, #FFC927)" id="Vector_2" />
          <path d={svgPaths.p2a0f6ac0} fill="var(--fill-0, #FFE567)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[246.75px] top-[34.27px]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[263.75px] not-italic text-[10.281px] text-black text-center top-[58.26px] whitespace-nowrap">Energy</p>
      <HighVoltage1 />
    </div>
  );
}

function AdhesiveBandage() {
  return (
    <div className="absolute left-[253.6px] size-[20px] top-[253.6px]" data-name="adhesive-bandage">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_125_1024)" id="adhesive-bandage">
          <path d={svgPaths.p1a5e2200} fill="var(--fill-0, #BDBDBD)" id="Vector" />
          <path d={svgPaths.pf36a600} fill="var(--fill-0, #E0E1E0)" id="Vector_2" />
          <path d={svgPaths.p208b5280} fill="var(--fill-0, #BDBDBD)" id="Vector_3" />
          <path d={svgPaths.p112c8580} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_125_1024">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[241.61px] top-[253.6px]">
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-[264.61px] not-italic text-[10.281px] text-black text-center top-[277.59px] whitespace-nowrap">
        <p className="leading-[normal] mb-0">Physical</p>
        <p className="leading-[normal]">Recovery</p>
      </div>
      <AdhesiveBandage />
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute h-[126.801px] left-[148.22px] top-[37.7px] w-[27.416px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.4163 126.801">
        <g id="Group 80">
          <path d={svgPaths.p3b03100} fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 19" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <circle cx="13.7082" cy="3.42719" fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 29" r="2.99866" stroke="var(--stroke-0, #CCCCCC)" strokeWidth="0.856759" />
        </g>
      </svg>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute h-[106.238px] left-[148.22px] top-[164.5px] w-[27.416px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.4163 106.238">
        <g id="Group 82">
          <path d={svgPaths.p33ce3900} fill="var(--fill-0, #5B9821)" fillOpacity="0.3" id="Ellipse 28" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <circle cx="13.7082" cy="102.811" fill="var(--fill-0, #5B9821)" fillOpacity="0.3" id="Ellipse 30" r="2.99866" stroke="var(--stroke-0, #CCCCCC)" strokeWidth="0.856759" />
        </g>
      </svg>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute h-[27.416px] left-[35.13px] top-[150.79px] w-[126.8px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 126.8 27.4164">
        <g id="Group 81">
          <path d={svgPaths.p1d12bf00} fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 21" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <circle cx="3.42704" cy="13.7083" fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 31" r="2.99866" stroke="var(--stroke-0, #CCCCCC)" strokeWidth="0.856759" />
        </g>
      </svg>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute h-[27.416px] left-[161.93px] top-[150.79px] w-[126.8px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 126.8 27.4164">
        <g id="Group 79">
          <path d={svgPaths.p3ebae180} fill="var(--fill-0, #5B9821)" fillOpacity="0.3" id="Ellipse 27" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <circle cx="123.373" cy="13.7083" fill="var(--fill-0, #5B9821)" fillOpacity="0.3" id="Ellipse 32" r="2.99866" stroke="var(--stroke-0, #CCCCCC)" strokeWidth="0.856759" />
        </g>
      </svg>
    </div>
  );
}

function Group14() {
  return (
    <div className="h-[105.811px] relative w-[27.416px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.4164 105.811">
        <g id="Group 83">
          <path d={svgPaths.p36e46200} fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 19" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <circle cx="13.8982" cy="3.42704" fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 29" r="2.99866" stroke="var(--stroke-0, #CCCCCC)" strokeWidth="0.856759" />
        </g>
      </svg>
    </div>
  );
}

function Group15() {
  return (
    <div className="h-[27.416px] relative w-[126.8px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 126.8 27.4164">
        <g id="Group 85">
          <path d={svgPaths.p3b99c660} fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 21" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <circle cx="3.42704" cy="13.7082" fill="var(--fill-0, #FFA8CA)" fillOpacity="0.3" id="Ellipse 31" r="2.99866" stroke="var(--stroke-0, #CCCCCC)" strokeWidth="0.856759" />
        </g>
      </svg>
    </div>
  );
}

function Group16() {
  return (
    <div className="h-[27.416px] relative w-[84.196px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 84.1965 27.4163">
        <g id="Group 86">
          <path d={svgPaths.p138a3600} fill="var(--fill-0, #5B9821)" fillOpacity="0.3" id="Ellipse 27" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
          <circle cx="80.7694" cy="13.7141" fill="var(--fill-0, #5B9821)" fillOpacity="0.3" id="Ellipse 32" r="2.99866" stroke="var(--stroke-0, #CCCCCC)" strokeWidth="0.856759" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[330.714px] left-[calc(50%+0.29px)] overflow-clip top-[calc(50%-56.64px)] w-[326.587px]">
      <Group1 />
      <Group8 />
      <Group4 />
      <Group9 />
      <Group3 />
      <Group2 />
      <Group6 />
      <Group7 />
      <Group5 />
      <Group11 />
      <Group13 />
      <Group12 />
      <Group10 />
      <div className="absolute flex items-center justify-center left-[152.23px] size-[94.206px] top-[79.99px]">
        <div className="flex-none rotate-45">
          <Group14 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[62.57px] size-[109.048px] top-[65.14px]">
        <div className="flex-none rotate-45">
          <Group15 />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[152.24px] size-[78.922px] top-[154.8px]">
        <div className="flex-none rotate-45">
          <Group16 />
        </div>
      </div>
      <div className="absolute left-[141.37px] size-[41.124px] top-[143.94px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.1245 41.1245">
          <path d={svgPaths.p2fba100} fill="var(--fill-0, #D9D9D9)" id="Polygon 2" stroke="var(--stroke-0, #D9D9D9)" strokeWidth="0.856759" />
        </svg>
      </div>
    </div>
  );
}

export default function Insight() {
  return (
    <div className="bg-white relative size-full" data-name="Insight">
      <PhoneInfo />
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[26px] left-[16px] text-[24px] text-black top-[56px] whitespace-nowrap">Insights</p>
      <div className="absolute bg-[#d9d9d9] h-[40px] left-[16px] rounded-[20px] top-[96px] w-[189px]" />
      <div className="absolute bg-[#7d7d7d] content-stretch flex h-[32px] items-center justify-center left-[20px] px-[16px] py-[8px] rounded-[16px] top-[100px]" data-name="Text">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Trends</p>
      </div>
      <div className="absolute content-stretch flex h-[32px] items-center justify-center left-[calc(12.5%+48.75px)] px-[16px] py-[8px] rounded-[16px] top-[100px]" data-name="Text">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">Stage Guide</p>
      </div>
      <Group25 />
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[16px] text-[16px] text-black top-[144px] whitespace-nowrap">Your Weekly Snapshot</p>
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(43.75%-159.88px)] text-[#7d7d7d] text-[12px] top-[168px] w-[294px]">A reflection of your mind, body, and heart this week.</p>
      <Frame1 />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[16px] text-[14px] text-black top-[600px] whitespace-nowrap">KEY TRENDS</p>
      <Group18 />
      <Group19 />
      <Group22 />
      <Group23 />
      <Group27 />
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
      <Frame />
    </div>
  );
}