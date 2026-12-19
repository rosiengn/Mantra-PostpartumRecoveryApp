import svgPaths from "./svg-8xwcdicgtx";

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
          <path d={svgPaths.p210d9d80} fill="var(--fill-0, black)" id="Wifi" />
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

function Group13() {
  return (
    <div className="absolute contents left-[16px] top-[97px]">
      <div className="absolute bg-white border border-[#7d7d7d] border-solid h-[79px] left-[16px] rounded-[16px] top-[97px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[32px] text-[12px] text-black top-[129px] w-[336px]">{`Gentle, progressive movement. Stop immediately if you feel pressure, leaking, or pain. `}</p>
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[32px] text-[10px] text-black top-[109px] w-[145px]">FOCUS THIS STAGE</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[246px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(12.5%+29.75px)] text-[12px] text-black top-[246px] w-[288px]">3 sets of 10 holds (squeeze, lift, hold 3 seconds, release). Build to longer holds over the weeks.</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[223.75px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(12.5%+29.75px)] text-[14px] text-black top-[223.75px] whitespace-nowrap">Pelvic floor exercises</p>
      <Group />
    </div>
  );
}

function WomanInLotusPositionMediumLightSkinTone() {
  return (
    <div className="absolute left-[32px] size-[24px] top-[232px]" data-name="woman-in-lotus-position-medium-light-skin-tone">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="woman-in-lotus-position-medium-light-skin-tone">
          <path d={svgPaths.p1fb09380} fill="var(--fill-0, #C48E6A)" id="Vector" />
          <path d={svgPaths.p243e9700} fill="var(--fill-0, #AB872F)" id="Vector_2" />
          <path d={svgPaths.p1335b300} fill="var(--fill-0, #C48E6A)" id="Vector_3" />
          <path d={svgPaths.p3a3e0900} fill="var(--fill-0, #7C7C7C)" id="Vector_4" />
          <path d={svgPaths.p56a0c00} fill="var(--fill-0, #C48E6A)" id="Vector_5" />
          <path d={svgPaths.pec99fdc} fill="var(--fill-0, #E0BB95)" id="Vector_6" />
          <path d={svgPaths.p185a9200} fill="var(--fill-0, #A87254)" id="Vector_7" />
          <path d={svgPaths.p39d58e00} fill="var(--fill-0, #C48E6A)" id="Vector_8" />
          <path d={svgPaths.p372b080} fill="var(--fill-0, #E0BB95)" id="Vector_9" />
          <path d={svgPaths.p179f1b80} fill="var(--fill-0, #E0BB95)" id="Vector_10" />
          <path d={svgPaths.p1bb39f80} fill="var(--fill-0, #A87254)" id="Vector_11" />
          <path d={svgPaths.p3259f800} fill="var(--fill-0, #E0BB95)" id="Vector_12" />
          <path d={svgPaths.pc364a00} fill="var(--fill-0, #A87254)" id="Vector_13" />
          <path d={svgPaths.pf4fe600} fill="var(--fill-0, #C48E6A)" id="Vector_14" />
          <g id="Group">
            <path d={svgPaths.p8e9a800} fill="var(--fill-0, #C48E6A)" id="Vector_15" />
            <path d={svgPaths.p34e3ce40} fill="var(--fill-0, #C48E6A)" id="Vector_16" />
          </g>
          <path d={svgPaths.p1deab000} fill="var(--fill-0, #A87254)" id="Vector_17" />
          <path d={svgPaths.p1ed3de00} fill="var(--fill-0, #E0BB95)" id="Vector_18" />
          <path d={svgPaths.p4d8bd00} fill="var(--fill-0, #785446)" id="Vector_19" />
          <path d={svgPaths.p3080f200} fill="var(--fill-0, #9B782C)" id="Vector_20" />
          <path d={svgPaths.pe238300} fill="var(--fill-0, #3F4040)" id="Vector_21" />
          <path d={svgPaths.p3c2649c0} fill="var(--fill-0, #C48E6A)" id="Vector_22" />
          <path d={svgPaths.pc1cff80} fill="var(--fill-0, #A87254)" id="Vector_23" />
          <path d={svgPaths.p2b626740} fill="var(--fill-0, #583EE2)" id="Vector_24" />
          <path d={svgPaths.p1cc84900} fill="var(--fill-0, #4B0FCE)" id="Vector_25" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[24px] top-[223.75px]">
      <div className="absolute bg-[#7d7d7d] left-[24px] rounded-[12px] size-[40px] top-[223.75px]" />
      <WomanInLotusPositionMediumLightSkinTone />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[calc(12.5%+29.75px)] px-[4px] rounded-[16px] top-[288px]">
      <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[0.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        From week 2
      </p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[16px] top-[208px]">
      <div className="absolute bg-[#d9d9d9] h-[112px] left-[16px] rounded-[16px] top-[208px] w-[370px]" />
      <Group3 />
      <Group2 />
      <Frame />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[366px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(12.5%+29.75px)] text-[12px] text-black top-[366px] w-[288px]">Start at 10-15 min. Add 5 minutes each week. A 30-min walk by week 6 is a healthy goal.</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[343.75px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(12.5%+29.75px)] text-[14px] text-black top-[343.75px] whitespace-nowrap">Daily walks</p>
      <Group1 />
    </div>
  );
}

function WomanWalkingFacingRight() {
  return (
    <div className="absolute left-[32px] size-[24px] top-[352px]" data-name="woman-walking-facing-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="woman-walking-facing-right">
          <path d={svgPaths.p1de2a200} fill="var(--fill-0, #543930)" id="Vector" />
          <path d={svgPaths.p149ca800} fill="url(#paint0_radial_125_1522)" id="Vector_2" />
          <path d={svgPaths.p2acbba00} fill="url(#paint1_radial_125_1522)" id="Vector_3" />
          <path d={svgPaths.p391bcb00} fill="url(#paint2_radial_125_1522)" id="Vector_4" />
          <path d={svgPaths.p3335380} fill="var(--fill-0, #FFCA28)" id="Vector_5" />
          <path d={svgPaths.p3ad6f3f0} fill="var(--fill-0, #795548)" id="Vector_6" />
          <path d={svgPaths.p24d5ac00} fill="var(--fill-0, #404040)" id="Vector_7" />
          <path d={svgPaths.p27632d80} fill="var(--fill-0, #6D4C41)" id="Vector_8" />
          <path d={svgPaths.p216a6080} fill="var(--fill-0, #616161)" id="Vector_9" />
          <path d={svgPaths.p25e59ac0} fill="var(--fill-0, #7C7C7C)" id="Vector_10" />
          <path d={svgPaths.pb1b9880} fill="url(#paint3_linear_125_1522)" id="Vector_11" />
          <path d={svgPaths.p3618480} fill="url(#paint4_linear_125_1522)" id="Vector_12" />
          <path d={svgPaths.p3a25cb00} fill="url(#paint5_linear_125_1522)" id="Vector_13" />
          <path d={svgPaths.p27716b40} fill="var(--fill-0, #4568AD)" id="Vector_14" />
          <path d={svgPaths.p29e5eb00} fill="var(--fill-0, #325599)" id="Vector_15" />
          <path d={svgPaths.p914c80} fill="var(--fill-0, #EDA600)" id="Vector_16" />
          <path d={svgPaths.p29e9e900} fill="var(--fill-0, #3615AF)" id="Vector_17" />
          <path d={svgPaths.p2b30f80} fill="var(--fill-0, #543930)" id="Vector_18" />
          <path d={svgPaths.p2b30f80} fill="url(#paint6_radial_125_1522)" id="Vector_19" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(10.7933 4.02946) rotate(-173.581) scale(2.53175 3.06119)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1522" r="1">
            <stop offset="0.526" stopColor="#6D4C41" stopOpacity="0" />
            <stop offset="1" stopColor="#6D4C41" />
          </radialGradient>
          <radialGradient cx="0" cy="0" gradientTransform="matrix(2.66831 0.459469 0.56685 -3.29182 8.48571 6.01507)" gradientUnits="userSpaceOnUse" id="paint1_radial_125_1522" r="1">
            <stop stopColor="#6D4C41" />
            <stop offset="0.526" stopColor="#6D4C41" stopOpacity="0" />
          </radialGradient>
          <radialGradient cx="0" cy="0" gradientTransform="matrix(1.46233 0.256706 0.818831 -4.66436 9.64187 4.41536)" gradientUnits="userSpaceOnUse" id="paint2_radial_125_1522" r="1">
            <stop offset="0.526" stopColor="#6D4C41" stopOpacity="0" />
            <stop offset="1" stopColor="#6D4C41" />
          </radialGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_125_1522" x1="14.2744" x2="11.04" y1="9.44325" y2="11.6932">
            <stop stopColor="#651FFF" />
            <stop offset="0.705" stopColor="#5914F2" />
            <stop offset="1" stopColor="#530EEB" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_125_1522" x1="12.9009" x2="13.4998" y1="13.1968" y2="9.68606">
            <stop offset="0.461" stopColor="#FFCA28" />
            <stop offset="1" stopColor="#FFB300" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_125_1522" x1="13.9991" x2="13.5778" y1="15.5929" y2="14.4956">
            <stop offset="0.456" stopColor="#FFCA28" />
            <stop offset="1" stopColor="#FFB300" />
          </linearGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(13.3297 3.21945) rotate(180) scale(2.34399)" gradientUnits="userSpaceOnUse" id="paint6_radial_125_1522" r="1">
            <stop offset="0.526" stopColor="#6D4C41" stopOpacity="0" />
            <stop offset="1" stopColor="#6D4C41" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[24px] top-[343.75px]">
      <div className="absolute bg-[#7d7d7d] left-[24px] rounded-[12px] size-[40px] top-[343.75px]" />
      <WomanWalkingFacingRight />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[calc(12.5%+29.75px)] px-[4px] rounded-[16px] top-[400px]">
      <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[0.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        From week 2
      </p>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute contents left-[16px] top-[328px]">
      <div className="absolute bg-[#d9d9d9] h-[104px] left-[16px] rounded-[16px] top-[328px] w-[370px]" />
      <Group4 />
      <Group6 />
      <Frame1 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[486px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(12.5%+29.75px)] text-[12px] text-black top-[486px] w-[288px]">Jop openers, shoulder rolls, gentle forward folds. Avoid deep twists and inversions until week 6.</p>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[463.75px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(12.5%+29.75px)] text-[14px] text-black top-[463.75px] whitespace-nowrap">Gentle yoga or stretching</p>
      <Group8 />
    </div>
  );
}

function WomanCartwheelingMediumLightSkinTone() {
  return (
    <div className="absolute left-[32px] size-[24px] top-[472px]" data-name="woman-cartwheeling-medium-light-skin-tone">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_125_1465)" id="woman-cartwheeling-medium-light-skin-tone">
          <path d={svgPaths.p133448b0} fill="var(--fill-0, #AB872F)" id="Vector" />
          <path d={svgPaths.p133448b0} fill="url(#paint0_radial_125_1465)" id="Vector_2" />
          <path d={svgPaths.p133448b0} fill="url(#paint1_radial_125_1465)" id="Vector_3" />
          <path d={svgPaths.p22df7b80} fill="url(#paint2_linear_125_1465)" id="Vector_4" />
          <path d={svgPaths.p7fe4d00} fill="url(#paint3_linear_125_1465)" id="Vector_5" />
          <path d={svgPaths.p22a8a900} fill="url(#paint4_linear_125_1465)" id="Vector_6" />
          <path d={svgPaths.p2a55b400} fill="url(#paint5_linear_125_1465)" id="Vector_7" />
          <path d={svgPaths.pb75d180} fill="url(#paint6_linear_125_1465)" id="Vector_8" />
          <path d={svgPaths.p69c1700} fill="var(--fill-0, #C48E6A)" id="Vector_9" />
          <path d={svgPaths.p169d7050} fill="var(--fill-0, #7C7C7C)" id="Vector_10" />
          <path d={svgPaths.p3e6229f0} fill="var(--fill-0, #E0BB95)" id="Vector_11" />
          <path d={svgPaths.pe9e8a00} fill="var(--fill-0, #6D4C41)" id="Vector_12" />
          <path d={svgPaths.p2b12b680} fill="var(--fill-0, #C48E6A)" id="Vector_13" />
          <g id="Group">
            <path d={svgPaths.p392d9240} fill="var(--fill-0, #5D4037)" id="Vector_14" />
            <path d={svgPaths.p2bdf7900} fill="var(--fill-0, #5D4037)" id="Vector_15" />
          </g>
          <path d={svgPaths.pd26b000} fill="var(--fill-0, #AB872F)" id="Vector_16" />
          <path d={svgPaths.p330b3900} fill="var(--fill-0, #AB872F)" id="Vector_17" />
          <path d={svgPaths.p330b3900} fill="url(#paint7_radial_125_1465)" id="Vector_18" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(18.6154 20.6535) scale(3.45975)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1465" r="1">
            <stop offset="0.875" stopColor="#BFA055" stopOpacity="0" />
            <stop offset="1" stopColor="#BFA055" />
          </radialGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(14.1141 20.7) scale(3.45975)" gradientUnits="userSpaceOnUse" id="paint1_radial_125_1465" r="1">
            <stop offset="0.825" stopColor="#BFA055" stopOpacity="0" />
            <stop offset="1" stopColor="#BFA055" />
          </radialGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_125_1465" x1="12.3004" x2="12.3004" y1="17.9248" y2="22.9487">
            <stop stopColor="#CCA47A" />
            <stop offset="0.5" stopColor="#E0BB95" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_125_1465" x1="17.2789" x2="22.6421" y1="14.9599" y2="16.9746">
            <stop stopColor="#CCA47A" />
            <stop offset="0.5" stopColor="#E0BB95" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_125_1465" x1="14.9895" x2="12.6319" y1="15.9137" y2="12.5286">
            <stop stopColor="#651FFF" />
            <stop offset="0.705" stopColor="#5914F2" />
            <stop offset="1" stopColor="#530EEB" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_125_1465" x1="13.0054" x2="14.6537" y1="8.23387" y2="1.22231">
            <stop stopColor="#CCA47A" />
            <stop offset="0.5" stopColor="#E0BB95" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_125_1465" x1="8.63494" x2="1.62319" y1="10.8705" y2="8.77763">
            <stop stopColor="#CCA47A" />
            <stop offset="0.5" stopColor="#E0BB95" />
          </linearGradient>
          <radialGradient cx="0" cy="0" gradientTransform="matrix(-1.46642 1.37647 1.39845 1.48941 16.5162 17.9542)" gradientUnits="userSpaceOnUse" id="paint7_radial_125_1465" r="1">
            <stop offset="0.794" stopColor="#BFA055" stopOpacity="0" />
            <stop offset="1" stopColor="#BFA055" />
          </radialGradient>
          <clipPath id="clip0_125_1465">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents left-[24px] top-[463.75px]">
      <div className="absolute bg-[#7d7d7d] left-[24px] rounded-[12px] size-[40px] top-[463.75px]" />
      <WomanCartwheelingMediumLightSkinTone />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[calc(12.5%+29.75px)] px-[4px] rounded-[16px] top-[520px]">
      <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[0.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        From week 3
      </p>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents left-[16px] top-[448px]">
      <div className="absolute bg-[#d9d9d9] h-[104px] left-[16px] rounded-[16px] top-[448px] w-[370px]" />
      <Group7 />
      <Group9 />
      <Frame2 />
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[606px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[normal] left-[calc(12.5%+29.75px)] text-[12px] text-black top-[606px] w-[288px]">Wait until after your 6-week check and explicit doctor clearance. Your pelvic floor needs time</p>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents left-[calc(12.5%+29.75px)] top-[583.75px]">
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-[calc(12.5%+29.75px)] text-[14px] text-black top-[583.75px] whitespace-nowrap">Running or high-impact</p>
      <Group11 />
    </div>
  );
}

function WomanRunningFacingRight() {
  return (
    <div className="absolute left-[32px] size-[24px] top-[592px]" data-name="woman-running-facing-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="woman-running-facing-right">
          <path d={svgPaths.p3a6d4d00} fill="var(--fill-0, #543930)" id="Vector" />
          <path d={svgPaths.pc2b1e00} fill="url(#paint0_radial_125_1436)" id="Vector_2" />
          <path d={svgPaths.p3dc87080} fill="url(#paint1_radial_125_1436)" id="Vector_3" />
          <path d={svgPaths.p3e2dd180} fill="url(#paint2_radial_125_1436)" id="Vector_4" />
          <path d={svgPaths.p30e9be80} fill="var(--fill-0, #616161)" id="Vector_5" />
          <path d={svgPaths.p39fd2180} fill="var(--fill-0, #325599)" id="Vector_6" />
          <path d={svgPaths.p3b4a2100} fill="var(--fill-0, #7C7C7C)" id="Vector_7" />
          <path d={svgPaths.p2c3b6d80} fill="var(--fill-0, #4568AD)" id="Vector_8" />
          <path d={svgPaths.p36c9d700} fill="var(--fill-0, #FFCA28)" id="Vector_9" />
          <path d={svgPaths.p39267d00} fill="var(--fill-0, #795548)" id="Vector_10" />
          <path d={svgPaths.p26024a80} fill="var(--fill-0, #404040)" id="Vector_11" />
          <path d={svgPaths.p26ce9b00} fill="url(#paint3_linear_125_1436)" id="Vector_12" />
          <path d={svgPaths.p28b39200} fill="var(--fill-0, #6D4C41)" id="Vector_13" />
          <path d={svgPaths.p1f246a00} fill="var(--fill-0, #543930)" id="Vector_14" />
          <path d={svgPaths.p1f246a00} fill="url(#paint4_radial_125_1436)" id="Vector_15" />
          <path d={svgPaths.p2989d600} fill="var(--fill-0, #3615AF)" id="Vector_16" />
          <path d={svgPaths.p3dfcfc00} fill="url(#paint5_linear_125_1436)" id="Vector_17" />
          <path d={svgPaths.pe32f3f0} fill="var(--fill-0, #EDA600)" id="Vector_18" />
          <path d={svgPaths.p1d215d00} fill="url(#paint6_linear_125_1436)" id="Vector_19" />
          <path d={svgPaths.p17116080} fill="url(#paint7_linear_125_1436)" id="Vector_20" />
          <path d={svgPaths.p3e953300} fill="var(--fill-0, #3615AF)" id="Vector_21" />
          <path d={svgPaths.p75e3a7c} fill="url(#paint8_linear_125_1436)" id="Vector_22" />
          <path d={svgPaths.p331d6f60} fill="url(#paint9_linear_125_1436)" id="Vector_23" />
          <path d={svgPaths.pdaa74d0} fill="url(#paint10_linear_125_1436)" id="Vector_24" />
          <path d={svgPaths.p21d48f80} fill="url(#paint11_linear_125_1436)" id="Vector_25" />
          <path d={svgPaths.p2bb56940} fill="url(#paint12_radial_125_1436)" id="Vector_26" />
          <path d={svgPaths.p178a36c0} fill="var(--fill-0, #EDA600)" id="Vector_27" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="matrix(-4.41139 1.61835 0.931388 2.53884 6.83815 3.55395)" gradientUnits="userSpaceOnUse" id="paint0_radial_125_1436" r="1">
            <stop offset="0.562" stopColor="#6D4C41" stopOpacity="0" />
            <stop offset="1" stopColor="#6D4C41" />
          </radialGradient>
          <radialGradient cx="0" cy="0" gradientTransform="matrix(-1.7934 -1.70629 -2.19917 2.31146 9.54321 3.58635)" gradientUnits="userSpaceOnUse" id="paint1_radial_125_1436" r="1">
            <stop offset="0.58" stopColor="#6D4C41" stopOpacity="0" />
            <stop offset="1" stopColor="#6D4C41" />
          </radialGradient>
          <radialGradient cx="0" cy="0" gradientTransform="matrix(1.47958 1.85631 2.84372 -2.26661 6.61262 3.99763)" gradientUnits="userSpaceOnUse" id="paint2_radial_125_1436" r="1">
            <stop stopColor="#6D4C41" />
            <stop offset="0.526" stopColor="#6D4C41" stopOpacity="0" />
          </radialGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_125_1436" x1="16.4248" x2="14.2215" y1="9.19631" y2="9.19631">
            <stop offset="0.598" stopColor="#FFCA28" />
            <stop offset="1" stopColor="#FFB300" />
          </linearGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(12.7127 2.91969) rotate(176.887) scale(2.38313)" gradientUnits="userSpaceOnUse" id="paint4_radial_125_1436" r="1">
            <stop offset="0.526" stopColor="#6D4C41" stopOpacity="0" />
            <stop offset="1" stopColor="#6D4C41" />
          </radialGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_125_1436" x1="14.1051" x2="9.30787" y1="9.16406" y2="10.5167">
            <stop stopColor="#651FFF" />
            <stop offset="0.705" stopColor="#5914F2" />
            <stop offset="1" stopColor="#530EEB" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_125_1436" x1="11.2517" x2="10.0221" y1="12.5426" y2="8.85375">
            <stop offset="0.598" stopColor="#FFCA28" />
            <stop offset="1" stopColor="#FFB300" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_125_1436" x1="10.5562" x2="9.32663" y1="12.7744" y2="9.0855">
            <stop offset="0.598" stopColor="#FFCA28" />
            <stop offset="1" stopColor="#FFB300" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_125_1436" x1="17.3621" x2="17.7382" y1="7.69087" y2="8.07056">
            <stop offset="0.5" stopColor="#FFCA28" />
            <stop offset="1" stopColor="#FFB300" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_125_1436" x1="17.5986" x2="16.4261" y1="8.71744" y2="7.40044">
            <stop stopColor="#FFB300" />
            <stop offset="0.138" stopColor="#FFCA28" />
            <stop offset="0.831" stopColor="#FFCA28" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_125_1436" x1="17.0709" x2="17.4377" y1="7.38263" y2="7.73644">
            <stop offset="0.5" stopColor="#FFCA28" />
            <stop offset="1" stopColor="#FFB300" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_125_1436" x1="17.0689" x2="16.1392" y1="7.7085" y2="8.41725">
            <stop offset="0.5" stopColor="#FFCA28" />
            <stop offset="1" stopColor="#FFB300" />
          </linearGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(16.9998 8.16345) rotate(180) scale(0.582507)" gradientUnits="userSpaceOnUse" id="paint12_radial_125_1436" r="1">
            <stop stopColor="#FFB300" />
            <stop offset="1" stopColor="#FFCA28" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents left-[24px] top-[583.75px]">
      <div className="absolute bg-[#7d7d7d] left-[24px] rounded-[12px] size-[40px] top-[583.75px]" />
      <WomanRunningFacingRight />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[calc(12.5%+29.75px)] px-[4px] rounded-[16px] top-[640px]">
      <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[0.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        After week 6 check
      </p>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents left-[16px] top-[568px]">
      <div className="absolute bg-[#d9d9d9] h-[104px] left-[16px] rounded-[16px] top-[568px] w-[370px]" />
      <Group10 />
      <Group12 />
      <Frame3 />
    </div>
  );
}

function MaterialSymbolsInfoRounded() {
  return (
    <div className="absolute left-[23.93px] size-[19.387px] top-[707.64px]" data-name="material-symbols:info-rounded">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.3874 19.3874">
        <g id="material-symbols:info-rounded">
          <path d={svgPaths.p2c2d600} fill="var(--fill-0, #E80000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents left-[16px] top-[696px]">
      <div className="absolute bg-[#fff1f1] border border-[red] border-solid h-[64px] left-[16px] rounded-[16px] top-[696px] w-[370px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[51.24px] not-italic text-[#7d7d7d] text-[12px] top-[706.67px] w-[302.827px]">Stop any movement immediately if you feel pressure, leaking, pain, or dizziness. Always listen to your body first.</p>
      <MaterialSymbolsInfoRounded />
    </div>
  );
}

export default function InsightExercise() {
  return (
    <div className="bg-white relative size-full" data-name="Insight_Exercise">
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
      <p className="[word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[26px] left-[36px] text-[24px] text-black top-[56px] whitespace-nowrap">Exercise</p>
      <div className="absolute flex h-[24px] items-center justify-center left-[16px] top-[57px] w-[12px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <WeuiArrowFilled />
        </div>
      </div>
      <Group13 />
      <Group5 />
      <Group14 />
      <Group15 />
      <Group16 />
      <Group17 />
    </div>
  );
}