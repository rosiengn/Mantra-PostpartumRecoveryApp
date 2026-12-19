import svgPaths from "./svg-pqzphprein";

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
          <path d={svgPaths.peca100} fill="var(--fill-0, black)" id="Wifi" />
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

function IconContainer3() {
  return (
    <div className="bg-[#e8def8] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0" data-name="Icon container">
      <StateLayer3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[24px] items-center left-[calc(50%+1px)] top-[133px]">
      <div className="content-stretch flex items-center justify-center p-[8px] relative rounded-[16px] shrink-0 w-[72px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">For you</p>
      </div>
      <div className="content-stretch flex items-center justify-center p-[8px] relative rounded-[16px] shrink-0 w-[72px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Topics</p>
      </div>
      <div className="bg-white content-stretch flex items-center justify-center p-[8px] relative rounded-[16px] shrink-0 w-[72px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Post</p>
      </div>
      <div className="content-stretch flex items-center justify-center p-[8px] relative rounded-[16px] shrink-0 w-[72px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Saved</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[17px] top-[128px]">
      <div className="absolute bg-[#d9d9d9] h-[40px] left-[17px] rounded-[20px] top-[128px] w-[370px]" />
      <Frame />
    </div>
  );
}

function MdiAnonymousCircle() {
  return (
    <div className="absolute left-[calc(12.5%+48.75px)] size-[32px] top-[256px]" data-name="mdi:anonymous-circle">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="mdi:anonymous-circle">
          <path d={svgPaths.p17491df0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[32px] top-[240px]">
      <div className="absolute bg-white h-[104px] left-[32px] rounded-[16px] top-[240px] w-[165px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[normal] left-[calc(12.5%+30.75px)] text-[12px] text-black top-[292px] whitespace-nowrap">Anonymous</p>
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[48px] text-[12px] text-black top-[313px] whitespace-nowrap">No one sees your name</p>
      <MdiAnonymousCircle />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[calc(62.5%+23.75px)] top-[262px]">
      <div className="absolute inset-[29.98%_25.12%_67.05%_68.41%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
          <circle cx="13" cy="13" fill="var(--fill-0, #D9D9D9)" id="Ellipse 38" r="13" />
        </svg>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(62.5%+36.75px)] text-[12px] text-black text-center top-[267px] whitespace-nowrap">C</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[calc(50%+4px)] top-[240px]">
      <div className="absolute bg-white h-[104px] left-[calc(50%+4px)] rounded-[16px] top-[240px] w-[165px]" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[normal] left-[calc(62.5%+37.25px)] text-[12px] text-black text-center top-[292px] whitespace-nowrap">As Cindy</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%+86.5px)] text-[12px] text-black text-center top-[313px] whitespace-nowrap">Show first name only</p>
      <Group3 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[16px] top-[376px]">
      <div className="absolute bg-[#d9d9d9] h-[128px] left-[16px] rounded-[16px] top-[376px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[32px] text-[10px] text-black top-[387px] whitespace-nowrap">TOPIC</p>
      <div className="absolute bg-white content-stretch flex h-[32px] items-center justify-center left-[32px] px-[12px] py-[8px] rounded-[16px] top-[408px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Emotions</p>
      </div>
      <div className="absolute bg-white content-stretch flex h-[32px] items-center justify-center left-[calc(25%+15.5px)] px-[12px] py-[8px] rounded-[16px] top-[408px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Recovery</p>
      </div>
      <div className="absolute bg-white content-stretch flex h-[32px] items-center justify-center left-1/2 px-[12px] py-[8px] rounded-[16px] top-[408px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Feeding</p>
      </div>
      <div className="absolute bg-white content-stretch flex h-[32px] items-center justify-center left-[calc(62.5%+26.75px)] px-[12px] py-[8px] rounded-[16px] top-[408px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Tips</p>
      </div>
      <div className="absolute bg-white content-stretch flex h-[32px] items-center justify-center left-[32px] px-[12px] py-[8px] rounded-[16px] top-[448px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Relationships</p>
      </div>
      <div className="absolute bg-white content-stretch flex h-[32px] items-center justify-center left-[calc(25%+37.5px)] px-[12px] py-[8px] rounded-[16px] top-[448px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Sleeps</p>
      </div>
      <div className="absolute bg-white content-stretch flex h-[32px] items-center justify-center left-[calc(50%+5px)] px-[12px] py-[8px] rounded-[16px] top-[448px]" data-name="Text">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Diet</p>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[16px] top-[520px]">
      <div className="absolute bg-[#d9d9d9] h-[152px] left-[16px] rounded-[16px] top-[520px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal h-[16.5px] leading-[normal] left-[32px] text-[10px] text-black top-[528px] w-[145px]">WHAT’S ON YOUR MIND?</p>
      <div className="absolute bg-white h-[104px] left-[32px] rounded-[16px] top-[552px] w-[338px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[44px] text-[#7d7d7d] text-[10px] top-[563px] whitespace-nowrap">Write freely – this community gets it...</p>
    </div>
  );
}

function ShareWithTheCommunity({ className }: { className?: string }) {
  return (
    <div className={className || "-translate-x-1/2 absolute bg-[#ccc] content-stretch flex h-[40px] items-center justify-center left-1/2 px-[80px] rounded-[32px] top-[688px] w-[338px]"} data-name="Share with the community">
      <p className="[word-break:break-word] font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[12px] text-black whitespace-nowrap">Share with the community</p>
    </div>
  );
}

export default function Community() {
  return (
    <div className="bg-white relative size-full" data-name="Community">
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
              <p className="[word-break:break-word] font-['Roboto:Medium',sans-serif] font-medium leading-[16px] min-w-full relative shrink-0 text-[#625b71] text-[12px] text-center tracking-[0.5px] w-[min-content]" style={{ fontVariationSettings: '"wdth" 100' }}>
                Support
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[26px] left-[16px] text-[24px] text-black top-[56px] whitespace-nowrap">Support</p>
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[26px] left-[16px] text-[12px] text-black top-[88px] whitespace-nowrap">You’re not alone in this journey</p>
      <Group />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[16px] text-[10px] text-black top-[179px] whitespace-nowrap">Your post is a safe space. Choose how you appear.</p>
      <div className="absolute bg-[#d9d9d9] h-[152px] left-[16px] rounded-[16px] top-[208px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[32px] text-[10px] text-black top-[219px] whitespace-nowrap">POST AS</p>
      <Group1 />
      <Group2 />
      <Group4 />
      <Group5 />
      <ShareWithTheCommunity />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%+0.5px)] text-[10px] text-black text-center top-[739px] whitespace-nowrap">All posts are reviews by our moderation team before going live.</p>
    </div>
  );
}