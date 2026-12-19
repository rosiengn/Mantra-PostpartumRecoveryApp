import svgPaths from "./svg-uif6itoier";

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
          <path d={svgPaths.p143f8100} fill="var(--fill-0, black)" id="Wifi" />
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

function WeuiArrowFilled() {
  return (
    <div className="h-[24px] relative w-[12px]" data-name="weui:arrow-filled">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 24">
        <g id="weui:arrow-filled">
          <path clipRule="evenodd" d={svgPaths.p1093a180} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Droplet({ className }: { className?: string }) {
  return (
    <div className={className || "absolute left-[33px] size-[32px] top-[240px]"} data-name="droplet">
      <div className="absolute inset-[3.18%_21.06%_3.26%_21.42%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.4046 29.9383">
          <path d={svgPaths.p371f1100} fill="var(--fill-0, #4EC1F5)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[50.33%_57.65%_18.57%_29.2%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.20556 9.9546">
          <path d={svgPaths.pd97b600} fill="var(--fill-0, #B3E2FB)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[16px] top-[216px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[160px] left-[16px] rounded-[12px] top-[216px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[33px] not-italic text-[16px] text-black top-[280px] whitespace-nowrap">Water with lemon</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[33px] not-italic text-[#7d7d7d] text-[14px] top-[303px] w-[148px]">Hydration + vitamin C for healing</p>
      <Droplet />
    </div>
  );
}

function Fish() {
  return (
    <div className="absolute left-[33px] size-[32px] top-[584px]" data-name="fish">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="fish">
          <path d={svgPaths.p37589000} fill="url(#paint0_linear_125_1314)" id="Vector" />
          <path d={svgPaths.p232a9100} fill="var(--fill-0, #1B65A6)" id="Vector_2" />
          <path d={svgPaths.p4bb8600} fill="var(--fill-0, #1B65A6)" id="Vector_3" />
          <path d={svgPaths.p22d4e700} fill="var(--fill-0, #262D33)" id="Vector_4" />
          <path d={svgPaths.p14693680} fill="var(--fill-0, #E0ECF3)" id="Vector_5" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_125_1314" x1="13.8183" x2="13.8183" y1="10.7765" y2="26.725">
            <stop offset="0.079" stopColor="#1483BC" />
            <stop offset="0.189" stopColor="#1F8CC2" />
            <stop offset="0.381" stopColor="#3CA4D3" />
            <stop offset="0.585" stopColor="#62C2E8" />
            <stop offset="0.962" stopColor="#99D6EF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[16px] top-[560px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[160px] left-[16px] rounded-[12px] top-[560px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[33px] not-italic text-[16px] text-black top-[624px] whitespace-nowrap">Oily fish 3x weekly</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[33px] not-italic text-[#7d7d7d] text-[14px] top-[647px] w-[148px]">Omega-3 reduces PPD risk</p>
      <Fish />
    </div>
  );
}

function TropicalDrink() {
  return (
    <div className="absolute left-[33px] size-[32px] top-[408px]" data-name="tropical-drink">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="tropical-drink">
          <path d={svgPaths.p227fe900} fill="var(--fill-0, white)" id="Vector" opacity="0.5" />
          <path d={svgPaths.p3de7bc80} fill="var(--fill-0, #E0E0E0)" id="Vector_2" opacity="0.7" />
          <path d={svgPaths.p543e700} fill="var(--fill-0, #C9C9C9)" id="Vector_3" />
          <path d={svgPaths.p33089d80} fill="var(--fill-0, #FFEBC9)" id="Vector_4" />
          <path d={svgPaths.p7283a00} fill="url(#paint0_radial_125_1331)" id="Vector_5" />
          <path d={svgPaths.pa84eaf0} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p5e43200} fill="var(--fill-0, #9F9F9F)" id="Vector_7" />
          <path d={svgPaths.p24195800} fill="var(--fill-0, #9F9F9F)" id="Vector_8" />
          <path d={svgPaths.p21c73f00} fill="var(--fill-0, #FF2A23)" id="Vector_9" />
          <path d={svgPaths.p3ca17600} fill="var(--fill-0, #DB0D25)" id="Vector_10" />
          <path d={svgPaths.p367c1700} fill="var(--fill-0, #DB0D25)" id="Vector_11" />
          <path d={svgPaths.p393dfd00} fill="var(--fill-0, #DB0D25)" id="Vector_12" />
          <path d={svgPaths.p9b6c300} fill="var(--fill-0, #F8C976)" id="Vector_13" />
          <path d={svgPaths.pa2d1480} fill="var(--fill-0, #C9C9C9)" id="Vector_14" />
          <path d={svgPaths.p2612d400} fill="var(--fill-0, #F9FBFA)" id="Vector_15" />
          <path d={svgPaths.p2e64e080} fill="var(--fill-0, #D5D5D5)" id="Vector_16" />
          <path d={svgPaths.p23e3b500} fill="var(--fill-0, white)" id="Vector_17" />
          <path d={svgPaths.pc1da200} fill="var(--fill-0, #9F9F9F)" id="Vector_18" />
          <path d={svgPaths.p37ac2400} fill="var(--fill-0, #FF8E00)" id="Vector_19" />
          <path d={svgPaths.p1908c480} fill="var(--fill-0, #FFA500)" id="Vector_20" />
          <path d={svgPaths.pcf87850} fill="var(--fill-0, #DC0D27)" id="Vector_21" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="matrix(0.123206 10.0157 -16.724 0.206345 15.904 11.7645)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1331" r="1">
            <stop offset="0.262" stopColor="#FFD3A6" />
            <stop offset="0.304" stopColor="#FFCF97" />
            <stop offset="0.384" stopColor="#FFC471" />
            <stop offset="0.494" stopColor="#FFB334" />
            <stop offset="0.578" stopColor="#FFA500" />
            <stop offset="0.667" stopColor="#FF8702" />
            <stop offset="0.817" stopColor="#FF5B05" />
            <stop offset="0.932" stopColor="#FF3F06" />
            <stop offset="1" stopColor="#FF3507" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[16px] top-[384px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[136px] left-[16px] rounded-[12px] top-[384px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[33px] not-italic text-[16px] text-black top-[448px] whitespace-nowrap">Green smoothie</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[33px] not-italic text-[#7d7d7d] text-[14px] top-[471px] w-[148px]">Folate, iron, fibre back on the menu</p>
      <TropicalDrink />
    </div>
  );
}

function GlassOfMilk() {
  return (
    <div className="absolute left-[calc(50%+22px)] size-[32px] top-[408px]" data-name="glass-of-milk">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="glass-of-milk">
          <path d={svgPaths.p15c78f00} fill="var(--fill-0, white)" id="Vector" opacity="0.5" />
          <path d={svgPaths.p139fa900} fill="var(--fill-0, #E0E0E0)" id="Vector_2" opacity="0.7" />
          <path d={svgPaths.pa8c2cd0} fill="var(--fill-0, #C0C0C0)" id="Vector_3" />
          <path d={svgPaths.p2d51ca80} fill="var(--fill-0, #FCF9E9)" id="Vector_4" />
          <path d={svgPaths.p1dad9f00} fill="var(--fill-0, #F0E7BA)" id="Vector_5" />
          <path d={svgPaths.p28495c00} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.pb527b80} fill="var(--fill-0, #D5D5D5)" id="Vector_7" />
          <path d={svgPaths.p31bfd700} fill="var(--fill-0, #C8C8C8)" id="Vector_8" />
          <path d={svgPaths.p2fde5e80} fill="var(--fill-0, white)" id="Vector_9" />
        </g>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[calc(50%+5px)] top-[384px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[136px] left-[calc(50%+5px)] rounded-[12px] top-[384px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%+22px)] not-italic text-[16px] text-black top-[448px] whitespace-nowrap">Green smoothie</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%+22px)] not-italic text-[#7d7d7d] text-[14px] top-[471px] w-[148px]">Folate, iron, fibre back on the menu</p>
      <GlassOfMilk />
    </div>
  );
}

function TeacupWithoutHandle() {
  return (
    <div className="absolute left-[calc(50%+22px)] size-[32px] top-[240px]" data-name="teacup-without-handle">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="teacup-without-handle">
          <path d={svgPaths.p23c23d00} fill="var(--fill-0, #5F989E)" id="Vector" />
          <path d={svgPaths.p3d76880} fill="var(--fill-0, #BACDD2)" id="Vector_2" />
          <path d={svgPaths.p1aab3ef0} fill="var(--fill-0, #DCEDF6)" id="Vector_3" />
          <path d={svgPaths.p22bcf50} fill="var(--fill-0, #EEF9FF)" id="Vector_4" />
          <path d={svgPaths.p220dd800} fill="var(--fill-0, #7DB240)" id="Vector_5" />
          <path d={svgPaths.p3b7e5080} fill="var(--fill-0, #AAD876)" id="Vector_6" />
          <path d={svgPaths.p20279ff1} fill="var(--fill-0, #DCEDF6)" id="Vector_7" opacity="0.6" />
          <path d={svgPaths.p15765380} fill="var(--fill-0, #DCEDF6)" id="Vector_8" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[calc(50%+5px)] top-[216px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[160px] left-[calc(50%+5px)] rounded-[12px] top-[216px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium h-[32px] leading-[normal] left-[calc(50%+22px)] not-italic text-[16px] text-black top-[280px] w-[145px]">Chamomile or ashwagandha tea</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%+22px)] not-italic text-[#7d7d7d] text-[14px] top-[322px] w-[141px]">Stress and cortisol support</p>
      <TeacupWithoutHandle />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[16px] top-[97px]">
      <div className="absolute bg-white border border-[#7d7d7d] border-solid h-[79px] left-[16px] rounded-[16px] top-[97px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[32px] text-[12px] text-black top-[129px] w-[336px]">Rebuilding energy, supporting mood, and reintroducing variety.</p>
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[32px] text-[10px] text-black top-[109px] w-[145px]">FOCUS THIS STAGE</p>
    </div>
  );
}

function Beans() {
  return (
    <div className="absolute left-[33px] size-[32px] top-[752px]" data-name="beans">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="beans">
          <path d={svgPaths.p1c5e0400} fill="var(--fill-0, #871E0C)" id="Vector" />
          <path d={svgPaths.p2332d900} fill="var(--fill-0, #A62714)" id="Vector_2" />
          <path d={svgPaths.p216f9b80} fill="var(--fill-0, #FBCB89)" id="Vector_3" />
          <path d={svgPaths.p103cc280} fill="var(--fill-0, #D16250)" id="Vector_4" />
          <path d={svgPaths.p7caca80} fill="var(--fill-0, #871E0C)" id="Vector_5" />
          <path d={svgPaths.p383dcd00} fill="var(--fill-0, #A62714)" id="Vector_6" />
          <path d={svgPaths.p172d4b00} fill="var(--fill-0, #D16250)" id="Vector_7" />
          <path d={svgPaths.p34548380} fill="var(--fill-0, #FBCB89)" id="Vector_8" />
          <path d={svgPaths.p325a7c80} fill="var(--fill-0, #871E0C)" id="Vector_9" />
          <path d={svgPaths.p30e67a80} fill="var(--fill-0, #A62714)" id="Vector_10" />
          <path d={svgPaths.p1d6c4500} fill="var(--fill-0, #FBCB89)" id="Vector_11" />
          <path d={svgPaths.p3cfac940} fill="var(--fill-0, #D16250)" id="Vector_12" />
        </g>
      </svg>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[16px] top-[728px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[136px] left-[16px] rounded-[12px] top-[728px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[33px] not-italic text-[16px] text-black top-[792px] whitespace-nowrap">{`Lentils & legumes`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[33px] not-italic text-[#7d7d7d] text-[14px] top-[815px] w-[148px]">Iron and protein without heaviness</p>
      <Beans />
    </div>
  );
}

function ChocolateBar() {
  return (
    <div className="absolute left-[calc(50%+22px)] size-[32px] top-[752px]" data-name="chocolate-bar">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="chocolate-bar">
          <path d={svgPaths.p1423000} fill="var(--fill-0, #50352F)" id="Vector" />
          <path d={svgPaths.p1ad1ed00} fill="var(--fill-0, #865C50)" id="Vector_2" />
          <path d={svgPaths.pe150300} fill="var(--fill-0, #50352F)" id="Vector_3" />
          <path d={svgPaths.p34be1a80} fill="var(--fill-0, #50352F)" id="Vector_4" />
          <path d={svgPaths.p1a99b00} fill="var(--fill-0, #50352F)" id="Vector_5" />
          <path d={svgPaths.p2427a380} fill="var(--fill-0, #DC0D28)" id="Vector_6" />
          <path d={svgPaths.p863b600} fill="var(--fill-0, #B0091B)" id="Vector_7" />
          <path d={svgPaths.pcaf0d00} fill="var(--fill-0, #B0B3AF)" id="Vector_8" />
          <path d={svgPaths.p1bb4f300} fill="var(--fill-0, #E4E0E8)" id="Vector_9" />
          <path d={svgPaths.ped6ea80} fill="var(--fill-0, #E0E0E0)" id="Vector_10" />
          <path d={svgPaths.p1af72480} fill="var(--fill-0, white)" id="Vector_11" />
        </g>
      </svg>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[calc(50%+5px)] top-[728px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[136px] left-[calc(50%+5px)] rounded-[12px] top-[728px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%+22px)] not-italic text-[16px] text-black top-[792px] whitespace-nowrap">Chocolate</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%+22px)] not-italic text-[#7d7d7d] text-[14px] top-[815px] w-[148px]">Magnesium for mood + a treat you deserve</p>
      <ChocolateBar />
    </div>
  );
}

function GreenSalad() {
  return (
    <div className="absolute left-[calc(50%+22px)] size-[32px] top-[584px]" data-name="green-salad">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="green-salad">
          <path d={svgPaths.p1727ea00} fill="var(--fill-0, #D5D5D5)" id="Vector" />
          <path d={svgPaths.p17d52e00} fill="var(--fill-0, #307D31)" id="Vector_2" />
          <path d={svgPaths.p1c5bff80} fill="var(--fill-0, #58A12F)" id="Vector_3" />
          <path d={svgPaths.pa51f200} fill="var(--fill-0, #86C82C)" id="Vector_4" />
          <path d={svgPaths.p7e60c00} fill="var(--fill-0, #D2608C)" id="Vector_5" />
          <path d={svgPaths.p22bbe00} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p3dc6cf00} fill="var(--fill-0, #FE2A19)" id="Vector_7" />
          <path d={svgPaths.p36a75180} fill="var(--fill-0, #CB1C35)" id="Vector_8" />
          <path d={svgPaths.p3ec00d00} fill="var(--fill-0, #FF5F5D)" id="Vector_9" />
          <path d={svgPaths.p2fe11e00} fill="var(--fill-0, #F7CA76)" id="Vector_10" />
          <path d={svgPaths.p22d92780} fill="var(--fill-0, #E9FCAE)" id="Vector_11" />
          <path d={svgPaths.pb44e600} fill="var(--fill-0, #307D31)" id="Vector_12" />
          <path d={svgPaths.p18e9600} fill="var(--fill-0, #E9FCAE)" id="Vector_13" />
          <path d={svgPaths.p3f169bf0} fill="var(--fill-0, white)" id="Vector_14" />
          <path d={svgPaths.p260a1000} fill="var(--fill-0, #D2608C)" id="Vector_15" />
          <path d={svgPaths.pa3d1980} fill="var(--fill-0, #2C7B2E)" id="Vector_16" />
          <path d={svgPaths.p3c3c4380} fill="var(--fill-0, #E0FEAC)" id="Vector_17" />
          <path d={svgPaths.p28738770} fill="var(--fill-0, #FE2A19)" id="Vector_18" />
          <path d={svgPaths.p8782300} fill="var(--fill-0, #CB1C35)" id="Vector_19" />
          <path d={svgPaths.p1434b200} fill="var(--fill-0, #FE6261)" id="Vector_20" />
          <path d={svgPaths.p1f682370} fill="var(--fill-0, #F7CA76)" id="Vector_21" />
          <path d={svgPaths.p3bfab752} fill="var(--fill-0, #86C82C)" id="Vector_22" />
          <path d={svgPaths.p1ab4b500} fill="var(--fill-0, #2D792A)" id="Vector_23" />
          <path d={svgPaths.p21b6b00} fill="var(--fill-0, #E7FCAE)" id="Vector_24" />
          <path d={svgPaths.p1a38af00} fill="var(--fill-0, white)" id="Vector_25" />
          <path d={svgPaths.p33d0a800} fill="var(--fill-0, #D2608C)" id="Vector_26" />
          <path d={svgPaths.p14e5fe00} fill="var(--fill-0, #F6F6F6)" id="Vector_27" />
          <path d={svgPaths.p1541df80} fill="var(--fill-0, white)" id="Vector_28" />
        </g>
      </svg>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents left-[calc(50%+5px)] top-[560px]">
      <div className="absolute bg-[#f5f5f5] border border-black border-solid h-[160px] left-[calc(50%+5px)] rounded-[12px] top-[560px] w-[180px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%+22px)] not-italic text-[16px] text-black top-[624px] w-[145px]">Leafy greens are back</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%+22px)] not-italic text-[#7d7d7d] text-[14px] top-[666px] w-[141px]">Folate, iron, and mood support</p>
      <GreenSalad />
    </div>
  );
}

export default function InsightEatDrink() {
  return (
    <div className="bg-white relative size-full" data-name="Insight_Eat&Drink">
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
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[26px] left-[36px] text-[24px] text-black top-[56px] whitespace-nowrap">{`Eat & Drink`}</p>
      <div className="absolute flex h-[24px] items-center justify-center left-[16px] top-[57px] w-[12px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <WeuiArrowFilled />
        </div>
      </div>
      <Group />
      <Group5 />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[16px] text-[10px] text-black top-[192px] w-[145px]">WHAT TO DRINK</p>
      <Group3 />
      <Group4 />
      <Group1 />
      <Group2 />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[16px] text-[10px] text-black top-[536px] w-[145px]">WHAT TO EAT</p>
      <Group6 />
      <Group7 />
      <Group8 />
    </div>
  );
}