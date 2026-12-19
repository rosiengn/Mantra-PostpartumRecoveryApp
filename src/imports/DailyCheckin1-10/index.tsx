import svgPaths from "./svg-qkpjqu9p37";

function Group2() {
  return (
    <div className="-translate-x-1/2 absolute contents left-1/2 top-[88px]">
      <div className="-translate-x-1/2 absolute bg-[#4e4e4e] h-[8px] left-[calc(12.5%+8.98px)] rounded-[8px] top-[88px] w-[86.467px]" />
      <div className="-translate-x-1/2 absolute bg-[#4e4e4e] h-[8px] left-[calc(37.5%+2.99px)] rounded-[8px] top-[88px] w-[86.467px]" />
      <div className="-translate-x-1/2 absolute bg-[#4e4e4e] h-[8px] left-[calc(62.5%-2.99px)] rounded-[8px] top-[88px] w-[86.467px]" />
      <div className="-translate-x-1/2 absolute bg-[#4e4e4e] h-[8px] left-[calc(87.5%-8.98px)] rounded-[8px] top-[88px] w-[86.467px]" />
    </div>
  );
}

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
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1416 12.1001">
          <path d={svgPaths.p279f8c00} fill="var(--fill-0, black)" id="Wifi" />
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
    <div className="-translate-x-1/2 absolute contents left-[calc(75%-6px)] top-[784px]">
      <div className="-translate-x-1/2 absolute bg-[#464646] border border-[#ccc] border-solid h-[48px] left-[calc(75%-6px)] rounded-[40px] top-[784px] w-[181px]" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[calc(75%-6px)] not-italic text-[16px] text-center text-white top-[798px] whitespace-nowrap">Done</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[16px] top-[784px]">
      <div className="-translate-x-1/2 absolute bg-white border border-[#ccc] border-solid h-[48px] left-[calc(25%+6px)] rounded-[40px] top-[784px] w-[181px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[calc(12.5%+37.75px)] not-italic text-[16px] text-black top-[798px] whitespace-nowrap">Back</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[16px] top-[224px]">
      <div className="absolute bg-[#d9d9d9] h-[160px] left-[16px] rounded-[16px] top-[224px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[32px] not-italic text-[12px] text-black top-[240px] w-[336px]">Anything your body or mind wants to say</p>
    </div>
  );
}

export default function DailyCheckin() {
  return (
    <div className="bg-white relative size-full" data-name="Daily checkin_1">
      <Group2 />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[79.5px] not-italic text-[16px] text-black text-center top-[128px] whitespace-nowrap">DAILY CHECK-IN</p>
      <PhoneInfo />
      <Group />
      <p className="[word-break:break-word] absolute font-['Inter:Medium_Italic',sans-serif] font-medium italic leading-[26px] left-[16px] text-[18px] text-black top-[160px] whitespace-nowrap">Anything you want to add?</p>
      <Group1 />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%-185px)] not-italic text-[#7d7d7d] text-[12px] top-[193px] w-[370px]">Optional. Just for you.</p>
      <Group3 />
    </div>
  );
}