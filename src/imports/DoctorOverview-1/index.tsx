import svgPaths from "./svg-bi8emrboql";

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
          <path d={svgPaths.p4d49900} fill="var(--fill-0, black)" id="Wifi" />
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

function IconContainer1() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[16px] shrink-0" data-name="Icon container">
      <StateLayer1 />
    </div>
  );
}

function StateLayer2() {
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

function IconContainer2() {
  return (
    <div className="bg-[#e8def8] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0" data-name="Icon container">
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
    <div className="[word-break:break-word] absolute contents leading-[26px] left-[16px] text-black top-[56px] whitespace-nowrap">
      <p className="absolute font-['Quicksand:Bold',sans-serif] font-bold left-[16px] text-[24px] top-[56px]">Doctor</p>
      <p className="absolute font-['Quicksand:Regular',sans-serif] font-normal left-[16px] text-[12px] top-[88px]">Prepare for your appointments with tracked insights</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[calc(25%+2.5px)] top-[169px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(25%+2.5px)] text-[12px] text-black top-[169px] whitespace-nowrap">St. Mary’s Women’s Clinic</p>
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(62.5%+10.75px)] text-[12px] text-black top-[169px] whitespace-nowrap">10:30 am</p>
      <div className="absolute left-[calc(62.5%-0.25px)] size-[3px] top-[176px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 3">
          <circle cx="1.5" cy="1.5" fill="var(--fill-0, black)" id="Ellipse 39" r="1.5" />
        </svg>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[calc(25%+1.5px)] top-[144px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(25%+2.5px)] text-[16px] text-black top-[144px] whitespace-nowrap">Dr. Patel</p>
      <Group2 />
      <div className="absolute bg-white content-stretch flex h-[16px] items-center justify-center left-[calc(25%+1.5px)] px-[8px] py-[4px] rounded-[16px] top-[192px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[8px] text-black whitespace-nowrap">5 days away</p>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="[word-break:break-word] absolute contents leading-[normal] left-[43px] text-white top-[156px] whitespace-nowrap">
      <p className="absolute font-['Quicksand:Regular',sans-serif] font-normal left-[43px] text-[12px] top-[156px]">JUN</p>
      <p className="absolute font-['Quicksand:SemiBold',sans-serif] font-semibold left-[44px] text-[24px] top-[167px]">12</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[24px] top-[144px]">
      <div className="absolute bg-[#7d7d7d] left-[24px] rounded-[16px] size-[64px] top-[144px]" />
      <Group3 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[16px] top-[128px]">
      <div className="absolute bg-[#d9d9d9] h-[96px] left-[16px] rounded-[16px] top-[128px] w-[370px]" />
      <Group5 />
      <Group4 />
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[278.25px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal h-[13.5px] leading-[normal] left-[calc(12.5%+29.75px)] text-[12px] text-black top-[278.25px] w-[194px]">{`18 days of mood, body & moments`}</p>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[255.75px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold h-[16.2px] leading-[normal] left-[calc(12.5%+29.75px)] text-[14px] text-black top-[255.75px] w-[94px]">Your patterns</p>
      <Group9 />
    </div>
  );
}

function UimGraphBar() {
  return (
    <div className="absolute left-[32px] size-[24px] top-[264px]" data-name="uim:graph-bar">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="uim:graph-bar">
          <path d={svgPaths.p27ecae70} fill="var(--fill-0, white)" id="Vector" opacity="0.25" />
          <path d={svgPaths.p2d296c00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p2597c770} fill="var(--fill-0, white)" id="Vector_3" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents left-[24px] top-[255.75px]">
      <div className="absolute bg-[#7d7d7d] left-[24px] rounded-[12px] size-[40px] top-[255.75px]" />
      <UimGraphBar />
    </div>
  );
}

function WeuiArrowFilled() {
  return (
    <div className="absolute h-[24px] left-[calc(87.5%+6.25px)] top-[264px] w-[12px]" data-name="weui:arrow-filled">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 24">
        <g id="weui:arrow-filled">
          <path clipRule="evenodd" d={svgPaths.p1093a180} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[16px] top-[240px]">
      <div className="absolute bg-[#d9d9d9] h-[72px] left-[16px] rounded-[16px] top-[240px] w-[370px]" />
      <Group8 />
      <Group10 />
      <WeuiArrowFilled />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[366.25px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal h-[13.5px] leading-[normal] left-[calc(12.5%+29.75px)] text-[12px] text-black top-[366.25px] w-[194px]">Suggested + your own</p>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[343.75px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(12.5%+29.75px)] text-[14px] text-black top-[343.75px] whitespace-nowrap">Your questions</p>
      <Group13 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[8.33%_8.33%_0.77%_8.33%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 21.814">
        <g id="Group">
          <g id="Vector" />
          <path d={svgPaths.p16709400} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function MingcuteQuestionFill() {
  return (
    <div className="absolute left-[32px] overflow-clip size-[24px] top-[352px]" data-name="mingcute:question-fill">
      <Group />
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute contents left-[24px] top-[343.75px]">
      <div className="absolute bg-[#7d7d7d] left-[24px] rounded-[12px] size-[40px] top-[343.75px]" />
      <MingcuteQuestionFill />
    </div>
  );
}

function WeuiArrowFilled1() {
  return (
    <div className="absolute h-[24px] left-[calc(87.5%+6.25px)] top-[352px] w-[12px]" data-name="weui:arrow-filled">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 24">
        <g id="weui:arrow-filled">
          <path clipRule="evenodd" d={svgPaths.p1093a180} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents left-[16px] top-[328px]">
      <div className="absolute bg-[#d9d9d9] h-[72px] left-[16px] rounded-[16px] top-[328px] w-[370px]" />
      <Group12 />
      <Group14 />
      <WeuiArrowFilled1 />
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[454.25px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal h-[13.5px] leading-[normal] left-[calc(12.5%+29.75px)] text-[12px] text-black top-[454.25px] w-[194px]">PDF summary send to Dr. Patel</p>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[431.75px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(12.5%+29.75px)] text-[14px] text-black top-[431.75px] whitespace-nowrap">{`Preview & share brief`}</p>
      <Group17 />
    </div>
  );
}

function BasilDocumentSolid() {
  return (
    <div className="absolute left-[32px] size-[24px] top-[440px]" data-name="basil:document-solid">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="basil:document-solid">
          <path clipRule="evenodd" d={svgPaths.p1c6bf100} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
          <path d={svgPaths.p3e6bf400} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents left-[24px] top-[431.75px]">
      <div className="absolute bg-[#7d7d7d] left-[24px] rounded-[12px] size-[40px] top-[431.75px]" />
      <BasilDocumentSolid />
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents left-[16px] top-[416px]">
      <div className="absolute bg-[#d9d9d9] h-[72px] left-[16px] rounded-[16px] top-[416px] w-[370px]" />
      <Group16 />
      <Group18 />
    </div>
  );
}

function Group21() {
  return (
    <div className="[word-break:break-word] absolute contents font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[46px] text-black top-[536px]">
      <p className="absolute h-[15px] left-[46px] text-[12px] top-[536px] w-[199px]">Anxiety present – 4th time this week</p>
      <p className="absolute h-[13.5px] left-[46px] text-[10px] top-[553px] w-[194px]">from emotion checkin</p>
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents left-[30px] top-[536px]">
      <Group21 />
      <div className="absolute left-[30px] size-[8px] top-[540px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #7D7D7D)" id="Ellipse 40" r="4" />
        </svg>
      </div>
    </div>
  );
}

function Group23() {
  return (
    <div className="[word-break:break-word] absolute contents font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[46px] text-black top-[576px]">
      <p className="absolute h-[15px] left-[46px] text-[12px] top-[576px] w-[69px]">Mixed mood</p>
      <p className="absolute h-[13.5px] left-[46px] text-[10px] top-[593px] w-[194px]">from mood picker</p>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute contents left-[30px] top-[576px]">
      <Group23 />
      <div className="absolute left-[30px] size-[8px] top-[580px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #7D7D7D)" id="Ellipse 40" r="4" />
        </svg>
      </div>
    </div>
  );
}

function Group25() {
  return (
    <div className="[word-break:break-word] absolute contents font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[46px] text-black top-[616px]">
      <p className="absolute h-[15px] left-[46px] text-[12px] top-[616px] w-[151px]">{`Chest & belly tension noted`}</p>
      <p className="absolute h-[13.5px] left-[46px] text-[10px] top-[633px] w-[194px]">from body map</p>
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents left-[30px] top-[616px]">
      <Group25 />
      <div className="absolute left-[30px] size-[8px] top-[620px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <circle cx="4" cy="4" fill="var(--fill-0, #7D7D7D)" id="Ellipse 40" r="4" />
        </svg>
      </div>
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents left-[16px] top-[504px]">
      <div className="absolute bg-[#d9d9d9] h-[152px] left-[16px] rounded-[16px] top-[504px] w-[370px]" />
      <Group20 />
      <Group22 />
      <Group24 />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal h-[13px] leading-[normal] left-[30px] text-[10px] text-black top-[512px] w-[157px]">ADDED FROM DAILY CHECK-IN</p>
    </div>
  );
}

export default function DoctorOverview() {
  return (
    <div className="bg-white relative size-full" data-name="Doctor - Overview">
      <PhoneInfo />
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
              <p className="[word-break:break-word] font-['Roboto:Medium',sans-serif] font-medium leading-[16px] min-w-full relative shrink-0 text-[#49454f] text-[12px] text-center tracking-[0.5px] w-[min-content]" style={{ fontVariationSettings: '"wdth" 100' }}>
                Insight
              </p>
            </div>
          </div>
        </div>
        <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Nav item 03">
          <div className="flex flex-col items-center size-full">
            <div className="content-stretch flex flex-col gap-[4px] items-center py-[6px] relative size-full">
              <IconContainer2 />
              <p className="[word-break:break-word] font-['Roboto:Medium',sans-serif] font-medium leading-[16px] min-w-full relative shrink-0 text-[#625b71] text-[12px] text-center tracking-[0.5px] w-[min-content]" style={{ fontVariationSettings: '"wdth" 100' }}>
                Doctor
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
      <Group1 />
      <Group6 />
      <Group7 />
      <Group11 />
      <Group15 />
      <Group19 />
    </div>
  );
}