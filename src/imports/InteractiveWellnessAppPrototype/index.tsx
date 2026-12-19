import svgPaths from "./svg-k41iui4d1v";
import imgImageYourProfile from "./6c57395c98b80b10decd3d661b40c7b06b835b6d.png";
import imgSosScreen from "./16e66cf501bdff9c7bff0b1f339295360781285d.png";
import imgImageWithFallback from "./8d763957ccdcf10406b50be2a10a4f360e99ad0c.png";

function Paragraph() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Lato:Medium',sans-serif] leading-[14.759px] not-italic relative shrink-0 text-[#9aa384] text-[9.839px] tracking-[0.1148px] uppercase whitespace-nowrap">You’re 2 weeks postpartum, Maya.</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <p className="[word-break:break-word] font-['Quicksand:Bold',sans-serif] font-bold leading-[22.958px] relative shrink-0 text-[#1f1f1f] text-[19.678px] w-[251.719px]">How are you healing today?</p>
    </div>
  );
}

function Heading1Margin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 1 (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4.92px] relative size-full">
        <Heading />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="relative shrink-0 w-[250.899px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.559px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[16.399px] relative shrink-0 text-[#646464] text-[11.479px] w-[251.719px]">The hardest days are still ahead — you are already doing it.</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="flex-[318_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[9.839px] relative size-full">
        <Paragraph />
        <Heading1Margin />
        <Paragraph1 />
      </div>
    </div>
  );
}

function ImageYourProfile() {
  return (
    <div className="pointer-events-none relative rounded-[13756163px] shrink-0 size-[29.518px]" data-name="Image (Your profile)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover rounded-[13756163px] size-full" src={imgImageYourProfile} />
      <div aria-hidden className="absolute border-[#ffa8ca] border-[1.23px] border-solid inset-0 rounded-[13756163px]" />
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Container5 />
        <ImageYourProfile />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[72.154px] relative shrink-0 w-full" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[9.09%]" data-name="Vector">
          <div className="absolute inset-[-5.56%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65.5946 65.5946">
              <path d={svgPaths.p2de39cc0} id="Vector" stroke="var(--stroke-0, #7D7D7D)" strokeOpacity="0.2" strokeWidth="6.55946" />
            </svg>
          </div>
        </div>
        <div className="absolute flex inset-[9.09%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
            <div className="relative size-full" data-name="Vector">
              <div className="absolute inset-[-5.56%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65.5946 65.5946">
                  <path d={svgPaths.p2de39cc0} id="Vector" stroke="var(--stroke-0, #3F5932)" strokeDasharray="185.46 185.46" strokeLinecap="round" strokeWidth="6.55946" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[18.039px] relative shrink-0 w-[33.617px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Roboto:Medium',sans-serif] font-medium leading-[18.039px] left-[0.06px] text-[18.039px] text-black top-[0.41px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          72%
        </p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[13.939px] relative shrink-0 w-[43.456px]" data-name="Text">
      <p className="[word-break:break-word] absolute font-['Quicksand:Regular',sans-serif] font-normal leading-[13.529px] left-[0.04px] text-[#7d7d7d] text-[9.019px] top-[0.2px] whitespace-nowrap">your week</p>
    </div>
  );
}

function TextMargin() {
  return (
    <div className="relative shrink-0" data-name="Text (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.559px] relative size-full">
        <Text1 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute left-0 size-[72.154px] top-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Text />
        <TextMargin />
      </div>
    </div>
  );
}

function RecoveryRing() {
  return (
    <div className="relative shrink-0 size-[72.154px]" data-name="RecoveryRing">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon />
        <Container8 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Medium',sans-serif] font-medium leading-[19.678px] relative shrink-0 text-[13.119px] text-black whitespace-nowrap">Your recovery is in motion</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[22.138px] relative shrink-0 w-[8.199px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Roboto:Medium',sans-serif] font-medium leading-[22.138px] left-[-0.05px] text-[14.759px] text-black top-0 whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          5
        </p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[13.939px] relative shrink-0 w-[39.357px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[13.529px] left-[0.04px] text-[#5e6b50] text-[9.019px] top-[0.21px] whitespace-nowrap">check-ins</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-[#dbe9d6] h-full relative rounded-[6.559px] shrink-0" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[9.839px] py-[4.92px] relative size-full">
          <Text2 />
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="relative shrink-0 size-[14.759px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[14.759px] left-0 not-italic text-[#0a0a0a] text-[14.759px] top-[0.2px] tracking-[-0.3603px] whitespace-nowrap">🌤️</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[9.019px] relative shrink-0 w-[50.836px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[9.019px] left-[-0.11px] text-[#7a5563] text-[9.019px] top-[-0.41px] whitespace-nowrap">Mood: lifting</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="bg-[#ffcce0] h-full relative rounded-[6.559px] shrink-0" data-name="Container">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.92px] items-center justify-center px-[9.839px] py-[4.92px] relative size-full">
          <Text4 />
          <Text5 />
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[52.476px] relative shrink-0 w-[178.745px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.559px] items-start pt-[6.559px] relative size-full">
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="flex-[218_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph2 />
        <Container10 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[13.119px] items-center relative size-full">
        <RecoveryRing />
        <Container9 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="drop-shadow-[0px_0.82px_2.583px_rgba(71,22,22,0.18)] relative rounded-[13.119px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(130.136deg, rgb(255, 250, 221) 7.9473%, rgb(248, 241, 240) 92.053%)" }} data-name="Container">
      <div className="content-stretch flex flex-col items-start p-[13.119px] relative size-full">
        <Container7 />
      </div>
    </div>
  );
}

function ContainerMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[26.238px] relative size-full">
        <Container6 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[46.238px] relative shrink-0 w-[290.256px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[13.119px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Regular',sans-serif] font-normal leading-[19.678px] relative shrink-0 text-[#646464] text-[13.119px] whitespace-nowrap">You showed up yesterday. That counts.</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#ffa8ca] h-[45.916px] left-0 rounded-[11.479px] top-0 w-[290.256px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[19.678px] left-[145.9px] text-[#3f5932] text-[13.119px] text-center top-[13.12px] whitespace-nowrap">Start today’s check-in</p>
    </div>
  );
}

function InlineContent() {
  return (
    <div className="h-[45.711px] relative shrink-0 w-full" data-name="Inline content">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[19.678px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.6784 19.6784">
        <g id="Icon">
          <path d={svgPaths.p14c70840} id="Vector" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
          <path d={svgPaths.p292b1380} id="Vector_2" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
          <path d={svgPaths.p329ce880} id="Vector_3" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 size-[19.678px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[22.958px] relative shrink-0 w-[68.054px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[11.274px] left-[34.03px] text-[#646464] text-[9.019px] text-center top-[-0.21px] w-[68.054px]">Need a moment?</p>
      </div>
    </div>
  );
}

function QuickCard() {
  return (
    <div className="bg-[#fdfbf7] flex-[113_0_0] h-full min-w-px relative rounded-[9.839px]" data-name="QuickCard">
      <div aria-hidden className="absolute border-[#b5d1a6] border-[0.82px] border-solid inset-0 pointer-events-none rounded-[9.839px]" />
      <div className="flex flex-col items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.92px] items-center p-[12.299px] relative size-full">
          <Container14 />
          <Text6 />
        </div>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[19.678px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.6784 19.6784">
        <g id="Icon">
          <path d="M6.55944 1.63987V4.91959" id="Vector" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
          <path d="M13.1189 1.63987V4.91959" id="Vector_2" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
          <path d={svgPaths.p9a64570} id="Vector_3" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
          <path d="M2.4598 8.19932H17.2186" id="Vector_4" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 size-[19.678px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[22.958px] relative shrink-0 w-[68.054px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[11.274px] left-[34.03px] text-[#646464] text-[9.019px] text-center top-[-0.21px] w-[68.054px]">Next appointment</p>
      </div>
    </div>
  );
}

function QuickCard1() {
  return (
    <div className="bg-[#fdfbf7] flex-[113_0_0] h-full min-w-px relative rounded-[9.839px]" data-name="QuickCard">
      <div aria-hidden className="absolute border-[#b5d1a6] border-[0.82px] border-solid inset-0 pointer-events-none rounded-[9.839px]" />
      <div className="flex flex-col items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.92px] items-center p-[12.299px] relative size-full">
          <Container15 />
          <Text7 />
        </div>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="relative rounded-[13756163px] shrink-0 size-[19.678px]" data-name="Image">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[13756163px] size-full" src={imgImageYourProfile} />
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[11.479px] relative shrink-0 w-[46.736px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[11.274px] left-[23.53px] text-[#646464] text-[9.019px] text-center top-[-0.31px] whitespace-nowrap">Abu is here</p>
      </div>
    </div>
  );
}

function QuickCard2() {
  return (
    <div className="bg-[#fdfbf7] flex-[113_0_0] h-full min-w-px relative rounded-[9.839px]" data-name="QuickCard">
      <div aria-hidden className="absolute border-[#b5d1a6] border-[0.82px] border-solid inset-0 pointer-events-none rounded-[9.839px]" />
      <div className="flex flex-col items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4.92px] items-center p-[12.299px] relative size-full">
          <Image />
          <Text8 />
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[85.273px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.559px] items-start pt-[13.119px] relative size-full">
        <QuickCard />
        <QuickCard1 />
        <QuickCard2 />
      </div>
    </div>
  );
}

function SectionTitle() {
  return (
    <div className="h-[39.678px] relative shrink-0 w-[290.256px]" data-name="SectionTitle">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[19.678px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Medium',sans-serif] font-medium leading-[19.678px] relative shrink-0 text-[13.119px] text-black whitespace-nowrap">Your circle</p>
      </div>
    </div>
  );
}

function Container17() {
  return <div className="bg-[#d9d9d9] relative rounded-[13756163px] shrink-0 size-[26.238px]" data-name="Container" />;
}

function Paragraph4() {
  return (
    <div className="h-[24.559px] relative shrink-0 w-[83.098px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.559px] relative size-full">
        <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[17.219px] relative shrink-0 text-[11.479px] text-black whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          Abu
        </p>
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[15.64px] relative shrink-0 w-[83.098px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[1.64px] relative size-full">
        <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[13.119px] relative shrink-0 text-[#7d7d7d] text-[9.839px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          Checked in 2h ago
        </p>
      </div>
    </div>
  );
}

function CircleCard() {
  return (
    <div className="bg-[#f5f5f5] flex-[117_0_0] h-full min-w-px relative rounded-[6.559px]" data-name="CircleCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[6.559px] relative size-full">
        <Container17 />
        <Paragraph4 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Container18() {
  return <div className="bg-[#d9d9d9] relative rounded-[13756163px] shrink-0 size-[26.238px]" data-name="Container" />;
}

function Paragraph6() {
  return (
    <div className="h-[24.559px] relative shrink-0 w-[83.098px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.559px] relative size-full">
        <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[17.219px] relative shrink-0 text-[11.479px] text-black whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          Mom
        </p>
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="relative shrink-0 w-[83.098px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[1.64px] relative size-full">
        <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[13.119px] relative shrink-0 text-[#7d7d7d] text-[9.839px] w-[83.633px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`Hasn't seen your update`}</p>
      </div>
    </div>
  );
}

function CircleCard1() {
  return (
    <div className="bg-[#f5f5f5] flex-[117_0_0] h-full min-w-px relative rounded-[6.559px]" data-name="CircleCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[6.559px] relative size-full">
        <Container18 />
        <Paragraph6 />
        <Paragraph7 />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0385 18.0385">
        <g id="Icon">
          <path d="M3.758 9.01923H14.2805" id="Vector" stroke="var(--stroke-0, #7D7D7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d="M9.01925 3.75798V14.2804" id="Vector_2" stroke="var(--stroke-0, #7D7D7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
        </g>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[14.759px] relative shrink-0 w-[17.219px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto:Regular',sans-serif] font-normal leading-[14.759px] left-[8.85px] text-[#7d7d7d] text-[9.839px] text-center top-0 whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          Add
        </p>
      </div>
    </div>
  );
}

function AddCircleCard() {
  return (
    <div className="flex-[103_0_0] h-full min-w-px relative rounded-[6.559px]" data-name="AddCircleCard">
      <div aria-hidden className="absolute border-[#7d7d7d] border-[0.82px] border-dashed inset-0 pointer-events-none rounded-[6.559px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.28px] items-center justify-center px-[0.82px] py-[13.939px] relative size-full">
          <Icon3 />
          <Text9 />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[97.572px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.559px] items-start pt-[6.559px] relative size-full">
        <CircleCard />
        <CircleCard1 />
        <AddCircleCard />
      </div>
    </div>
  );
}

function SectionTitle1() {
  return (
    <div className="h-[39.678px] relative shrink-0 w-[290.256px]" data-name="SectionTitle">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[19.678px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Medium',sans-serif] font-medium leading-[19.678px] relative shrink-0 text-[13.119px] text-black whitespace-nowrap">Gentle reminder</p>
      </div>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[17.219px] relative shrink-0 text-[#646464] text-[11.479px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          We’ll remind you with kindness
        </p>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[13.119px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.1189 13.1189">
        <g id="Icon">
          <path d={svgPaths.p1f5a7f80} id="Vector" stroke="var(--stroke-0, #FFA8CA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.09324" />
          <path d={svgPaths.pa5bf000} id="Vector_2" stroke="var(--stroke-0, #FFA8CA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.09324" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-[#ffeef4] relative rounded-[13756163px] shrink-0 size-[29.518px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[17.219px] relative shrink-0 text-[#646464] text-[11.479px] whitespace-nowrap">Magnesium</p>
      </div>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Light',sans-serif] font-light leading-[15.989px] relative shrink-0 text-[#646464] text-[10.659px] whitespace-nowrap">1 tablet</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="flex-[182_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph9 />
        <Paragraph10 />
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[17.219px] relative shrink-0 w-[44.276px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[17.219px] left-[-0.02px] text-[#8257b3] text-[11.479px] top-[-0.61px] whitespace-nowrap">7:00 p.m</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="bg-[#fdfbf7] relative rounded-[6.559px] shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#cba9df] border-[0.82px] border-solid inset-0 pointer-events-none rounded-[6.559px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[9.839px] items-center p-[10.659px] relative size-full">
          <Container21 />
          <Container22 />
          <Text10 />
        </div>
      </div>
    </div>
  );
}

function ContainerMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[9.839px] relative size-full">
        <Container20 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="drop-shadow-[0px_0.82px_2.583px_rgba(71,22,22,0.15)] relative rounded-[13.119px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(119.422deg, rgb(245, 233, 255) 6.9018%, rgb(248, 241, 240) 93.098%)" }} data-name="Container">
      <div className="content-stretch flex flex-col items-start p-[13.119px] relative size-full">
        <Paragraph8 />
        <ContainerMargin2 />
      </div>
    </div>
  );
}

function ContainerMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.559px] relative size-full">
        <Container19 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16.399px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.3986 16.3986">
        <g id="Icon">
          <path d={svgPaths.pff86300} fill="var(--fill-0, #FFD6E4)" id="Vector" stroke="var(--stroke-0, #FF5E8F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.36655" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-white relative rounded-[13756163px] shrink-0 size-[32.797px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[19.678px] relative shrink-0 text-[13.119px] text-black whitespace-nowrap">I need support now</p>
      </div>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Roboto:Regular',sans-serif] font-normal leading-[17.219px] relative shrink-0 text-[#646464] text-[11.479px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          Tap for immediate help
        </p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="flex-[237_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph11 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[21.318px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.3182 21.3182">
        <g id="Icon">
          <path d={svgPaths.p30160680} id="Vector" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.77652" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch drop-shadow-[0px_0.82px_2.583px_rgba(87,0,0,0.18)] flex gap-[9.839px] items-center p-[11.069px] relative rounded-[13.119px] shrink-0 w-[290.256px]" style={{ backgroundImage: "linear-gradient(138.094deg, rgb(250, 226, 222) 7.2131%, rgb(253, 244, 237) 92.787%)" }} data-name="Button">
      <div aria-hidden className="absolute border-[#ff8db0] border-[1.23px] border-solid inset-0 pointer-events-none rounded-[13.119px]" />
      <Container23 />
      <Container24 />
      <Icon6 />
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Button (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[19.678px] relative size-full">
        <Button1 />
      </div>
    </div>
  );
}

function SectionTitle2() {
  return (
    <div className="h-[39.678px] relative shrink-0 w-[290.256px]" data-name="SectionTitle">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[19.678px] relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Medium',sans-serif] font-medium leading-[19.678px] relative shrink-0 text-[13.119px] text-black whitespace-nowrap">What might help today</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[18.039px] left-[9.5px] not-italic text-[#0a0a0a] text-[18.039px] text-center top-[0.82px] tracking-[-0.2114px] whitespace-nowrap">🌳</p>
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[12.299px] relative shrink-0 w-[57.395px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[12.299px] left-[28.96px] text-[#3f5932] text-[9.839px] text-center top-0 whitespace-nowrap">Step outside</p>
      </div>
    </div>
  );
}

function ButtonStepOutside() {
  return (
    <div className="bg-[#fdfbf7] flex-[83_0_0] h-[73.794px] min-w-px relative rounded-[6.559px]" data-name="Button - Step outside">
      <div aria-hidden className="absolute border-[#b5d1a6] border-[0.82px] border-solid inset-0 pointer-events-none rounded-[6.559px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.28px] items-center justify-center px-[4.1px] py-[0.82px] relative size-full">
          <Text11 />
          <Text12 />
        </div>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[18.039px] left-[9.5px] not-italic text-[#0a0a0a] text-[18.039px] text-center top-[0.82px] tracking-[-0.2114px] whitespace-nowrap">📓</p>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[12.299px] relative shrink-0 w-[32.797px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[12.299px] left-[16.54px] text-[#3f5932] text-[9.839px] text-center top-0 whitespace-nowrap">Reflect</p>
      </div>
    </div>
  );
}

function ButtonReflect() {
  return (
    <div className="bg-[#fdfbf7] flex-[83_0_0] h-[73.794px] min-w-px relative rounded-[6.559px]" data-name="Button - Reflect">
      <div aria-hidden className="absolute border-[#b5d1a6] border-[0.82px] border-solid inset-0 pointer-events-none rounded-[6.559px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.28px] items-center justify-center px-[4.1px] py-[0.82px] relative size-full">
          <Text13 />
          <Text14 />
        </div>
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[18.039px] left-[9.5px] not-italic text-[#0a0a0a] text-[18.039px] text-center top-[0.82px] tracking-[-0.2114px] whitespace-nowrap">🧘</p>
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[24.598px] relative shrink-0 w-[59.855px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[12.299px] left-[29.93px] text-[#3f5932] text-[9.839px] text-center top-0 w-[59.855px]">Gentle stretch</p>
      </div>
    </div>
  );
}

function ButtonGentleStretch() {
  return (
    <div className="bg-[#fdfbf7] flex-[83_0_0] h-[73.794px] min-w-px relative rounded-[6.559px]" data-name="Button - Gentle stretch">
      <div aria-hidden className="absolute border-[#b5d1a6] border-[0.82px] border-solid inset-0 pointer-events-none rounded-[6.559px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.28px] items-center justify-center px-[4.1px] py-[0.82px] relative size-full">
          <Text15 />
          <Text16 />
        </div>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[18.039px] left-[9.5px] not-italic text-[#0a0a0a] text-[18.039px] text-center top-[0.82px] tracking-[-0.2114px] whitespace-nowrap">💧</p>
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[12.299px] relative shrink-0 w-[53.296px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[12.299px] left-[26.83px] text-[#3f5932] text-[9.839px] text-center top-0 whitespace-nowrap">Drink water</p>
      </div>
    </div>
  );
}

function ButtonDrinkWater() {
  return (
    <div className="bg-[#fdfbf7] flex-[83_0_0] h-[73.794px] min-w-px relative rounded-[6.559px]" data-name="Button - Drink water">
      <div aria-hidden className="absolute border-[#b5d1a6] border-[0.82px] border-solid inset-0 pointer-events-none rounded-[6.559px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.28px] items-center justify-center px-[4.1px] py-[0.82px] relative size-full">
          <Text17 />
          <Text18 />
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.559px] items-start pt-[6.559px] relative size-full">
        <ButtonStepOutside />
        <ButtonReflect />
        <ButtonGentleStretch />
        <ButtonDrinkWater />
      </div>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Bold',sans-serif] font-bold leading-[19.678px] relative shrink-0 text-[13.119px] text-black whitespace-nowrap">You’re not alone in this</p>
      </div>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[21.28px] relative shrink-0 w-[264.018px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[3.28px] relative size-full">
        <p className="[word-break:break-word] font-['Lato:Italic',sans-serif] italic leading-[17.219px] relative shrink-0 text-[#7d7d7d] text-[11.479px] whitespace-nowrap">“I felt exactly like this at week 3...”</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-[#ffa8ca] h-[36.077px] left-0 rounded-[32.797px] top-[9.84px] w-[264.018px]" data-name="Button">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[19.678px] left-[132.87px] text-[#3f5932] text-[13.119px] text-center top-[8.2px] whitespace-nowrap">Read similar stories</p>
    </div>
  );
}

function InlineContent1() {
  return (
    <div className="h-[45.916px] relative shrink-0 w-full" data-name="Inline content">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button2 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="drop-shadow-[0px_0.82px_2.583px_rgba(71,22,22,0.12)] relative rounded-[13.119px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(120.572deg, rgb(255, 227, 184) 7.2131%, rgb(255, 255, 255) 92.787%)" }} data-name="Container">
      <div className="content-stretch flex flex-col items-start p-[13.119px] relative size-full">
        <Paragraph13 />
        <Paragraph14 />
        <InlineContent1 />
      </div>
    </div>
  );
}

function ContainerMargin3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[19.678px] relative size-full">
        <Container26 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[122.99px] pt-[52.476px] px-[19.678px] relative size-full">
        <Container4 />
        <ContainerMargin />
        <Paragraph3 />
        <InlineContent />
        <Container13 />
        <SectionTitle />
        <Container16 />
        <SectionTitle1 />
        <ContainerMargin1 />
        <ButtonMargin />
        <SectionTitle2 />
        <Container25 />
        <ContainerMargin3 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[724px] items-start left-0 overflow-clip top-0 w-[329.613px]" data-name="Container">
      <Container3 />
    </div>
  );
}

function Container27() {
  return <div className="absolute bg-gradient-to-b from-[rgba(226,236,201,0)] h-[45.916px] left-0 to-[#e2ecc9] top-[615.77px] w-[329.613px]" data-name="Container" />;
}

function Icon7() {
  return (
    <div className="absolute left-0 size-[4.1px] top-0" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.09966 4.09966">
        <g clipPath="url(#clip0_79_748)" id="Icon">
          <path d={svgPaths.p10a78800} fill="var(--fill-0, #D9D9D9)" id="Ellipse 33" />
        </g>
        <defs>
          <clipPath id="clip0_79_748">
            <rect fill="white" height="4.09966" width="4.09966" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 size-[4.1px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[3.85%_4.29%_3.84%_4.29%]" data-name="Group">
      <div className="absolute inset-[-4.17%_-4.69%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3488 15.9889">
          <g id="Group">
            <path d={svgPaths.p30a67200} id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.22989" />
            <path d={svgPaths.p7fc8700} id="Vector_2" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.22989" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="h-[15.989px] relative shrink-0 w-[14.349px]" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Group1 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[-0.82px] top-[-0.82px]" data-name="Container">
      <Icon8 />
    </div>
  );
}

function Group() {
  return (
    <div className="h-[14.759px] relative shrink-0 w-[13.119px]" data-name="Group">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container31 />
      </div>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[13.119px] relative shrink-0 w-[82.813px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Lato:Medium',sans-serif] leading-[13.119px] left-[41.42px] not-italic text-[9.839px] text-center text-white top-[-0.61px] tracking-[0.41px] whitespace-nowrap">Home</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[62.315px] relative shrink-0 w-[82.813px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6.559px] items-center pb-[4.92px] pt-[12.299px] relative size-full">
        <Container30 />
        <Group />
        <Paragraph15 />
      </div>
    </div>
  );
}

function NavItem3() {
  return (
    <div className="flex-[101_0_0] h-[62.315px] min-w-[0.8199319839477539px] relative" data-name="NavItem3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-w-[inherit] relative size-full">
        <Container29 />
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="absolute left-0 size-[4.1px] top-0" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.09966 4.09966">
        <g id="Icon">
          <path d={svgPaths.p47ab800} fill="var(--fill-0, #D9D9D9)" id="Ellipse 33" opacity="0" />
        </g>
      </svg>
    </div>
  );
}

function Container33() {
  return (
    <div className="relative shrink-0 size-[4.1px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-0 size-[14.759px] top-0" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.7588 14.7588">
        <g clipPath="url(#clip0_79_697)" id="Icon">
          <path clipRule="evenodd" d={svgPaths.p382b9c00} fill="var(--fill-0, #274418)" fillRule="evenodd" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_79_697">
            <rect fill="white" height="14.7588" width="14.7588" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0 size-[14.759px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[13.119px] relative shrink-0 w-[82.813px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Lato:Medium',sans-serif] leading-[13.119px] left-[41.61px] not-italic text-[#274418] text-[9.839px] text-center top-[-0.61px] tracking-[0.41px] whitespace-nowrap">Insights</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[62.315px] relative shrink-0 w-[82.813px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6.559px] items-center pb-[4.92px] pt-[12.299px] relative size-full">
        <Container33 />
        <Container34 />
        <Paragraph16 />
      </div>
    </div>
  );
}

function NavItem() {
  return (
    <div className="flex-[101_0_0] h-[62.315px] min-w-[0.8199319839477539px] relative" data-name="NavItem">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-w-[inherit] relative size-full">
        <Container32 />
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="absolute left-0 size-[4.1px] top-0" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.09966 4.09966">
        <g id="Icon">
          <path d={svgPaths.p47ab800} fill="var(--fill-0, #274418)" id="Ellipse 33" opacity="0" />
        </g>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="relative shrink-0 size-[4.1px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="h-[15.079px] relative shrink-0 w-[17.539px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5388 15.079">
        <g clipPath="url(#clip0_79_694)" id="Icon">
          <path d={svgPaths.p32947e00} fill="var(--fill-0, #274418)" id="Vector" stroke="var(--stroke-0, #274418)" strokeWidth="0.163908" />
        </g>
        <defs>
          <clipPath id="clip0_79_694">
            <rect fill="white" height="15.079" width="17.5388" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0" data-name="Container">
      <Icon12 />
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[14.759px] relative shrink-0 w-[17.219px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container38 />
      </div>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[13.119px] relative shrink-0 w-[82.813px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Lato:Medium',sans-serif] leading-[13.119px] left-[41.68px] not-italic text-[#274418] text-[9.839px] text-center top-[-0.61px] tracking-[0.41px] whitespace-nowrap">Support</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[62.315px] relative shrink-0 w-[82.813px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6.559px] items-center pb-[4.92px] pt-[12.299px] relative size-full">
        <Container36 />
        <Container37 />
        <Paragraph17 />
      </div>
    </div>
  );
}

function NavItem2() {
  return (
    <div className="flex-[101_0_0] h-[62.315px] min-w-[0.8199319839477539px] relative" data-name="NavItem2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-w-[inherit] relative size-full">
        <Container35 />
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="absolute left-0 size-[4.1px] top-0" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.09966 4.09966">
        <g id="Icon">
          <path d={svgPaths.p47ab800} fill="var(--fill-0, #D9D9D9)" id="Ellipse 33" opacity="0" />
        </g>
      </svg>
    </div>
  );
}

function Container40() {
  return (
    <div className="relative shrink-0 size-[4.1px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[5%_4.55%]" data-name="Group">
      <div className="absolute inset-[-5.56%_-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0385 16.3987">
          <g id="Group">
            <path d={svgPaths.p2b879680} id="Vector" stroke="var(--stroke-0, #274418)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
            <path d={svgPaths.p3c654680} id="Vector_2" stroke="var(--stroke-0, #274418)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
            <path d={svgPaths.p1b2d1700} id="Vector_3" stroke="var(--stroke-0, #274418)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.63986" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="h-[16.399px] relative shrink-0 w-[18.039px]" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Group3 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[-0.82px] top-[-0.82px]" data-name="Container">
      <Icon14 />
    </div>
  );
}

function Group2() {
  return (
    <div className="h-[14.759px] relative shrink-0 w-[16.399px]" data-name="Group1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container41 />
      </div>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="h-[13.119px] relative shrink-0 w-[82.813px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Lato:Medium',sans-serif] leading-[13.119px] left-[41.44px] not-italic text-[#274418] text-[9.839px] text-center top-[-0.61px] tracking-[0.41px] whitespace-nowrap">Doctor</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[62.315px] relative shrink-0 w-[82.813px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6.559px] items-center pb-[4.92px] pt-[12.299px] relative size-full">
        <Container40 />
        <Group2 />
        <Paragraph18 />
      </div>
    </div>
  );
}

function NavItem1() {
  return (
    <div className="flex-[101_0_0] h-[62.315px] min-w-[0.8199319839477539px] relative" data-name="NavItem1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-w-[inherit] relative size-full">
        <Container39 />
      </div>
    </div>
  );
}

function NavigationBarVerticalItems() {
  return (
    <div className="h-[62.315px] relative shrink-0 w-[329.613px]" style={{ backgroundImage: "linear-gradient(-0.00865672deg, rgb(214, 153, 171) 0.22181%, rgb(245, 202, 212) 296.67%)" }} data-name="NavigationBarVerticalItems">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <NavItem3 />
        <NavItem />
        <NavItem2 />
        <NavItem1 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex flex-col h-[78.713px] items-start left-0 pb-[16.399px] top-[645.29px]" style={{ backgroundImage: "linear-gradient(-0.0109348deg, rgb(214, 153, 171) 0.22181%, rgb(245, 202, 212) 296.67%)" }} data-name="Container">
      <NavigationBarVerticalItems />
    </div>
  );
}

function SosScreen() {
  return <div className="absolute blur-[32.797px] h-[623.148px] left-[-23.78px] top-[49.2px] w-[377.169px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 377.17 623.15' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 31.157 18.858 0 188.58 311.57)'><stop stop-color='rgba(255,136,169,0.22)' offset='0'/><stop stop-color='rgba(255,136,169,0)' offset='0.72'/></radialGradient></defs></svg>\")" }} data-name="SosScreen" />;
}

function SosScreen1() {
  return (
    <div className="absolute h-[724px] left-0 opacity-4 top-0 w-[329.613px]" data-name="SosScreen">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[13.59%] left-0 max-w-none top-0 w-[29.85%]" src={imgSosScreen} />
      </div>
    </div>
  );
}

function ImageWithFallback() {
  return (
    <div className="relative shrink-0 size-[122.99px]" data-name="ImageWithFallback">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWithFallback} />
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-[122.99px]" data-name="Container">
      <ImageWithFallback />
    </div>
  );
}

function ContainerTransform1() {
  return (
    <div className="relative shrink-0 size-[122.99px]" data-name="Container (transform)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="absolute flex items-center justify-center left-[-23.24px] size-[169.476px] top-[-23.24px]">
          <div className="-rotate-32 flex-none">
            <Container44 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[29.518px] relative shrink-0 w-[207.443px]" data-name="Heading 1">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[29.518px] left-[103.65px] text-[19.678px] text-black text-center top-0 whitespace-nowrap">You did the right thing.</p>
    </div>
  );
}

function Heading1Margin1() {
  return (
    <div className="relative shrink-0" data-name="Heading 1 (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6.559px] relative size-full">
        <Heading1 />
      </div>
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="h-[24.598px] relative shrink-0 w-[167.266px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[24.598px] left-[83.81px] text-[#e36d9b] text-[16.399px] text-center top-[-0.41px] whitespace-nowrap">Reaching out matters.</p>
      </div>
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[32.797px] max-w-[229.58096313476562px] relative shrink-0 w-[229.581px]" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.399px] left-[114.79px] not-italic text-[#646464] text-[11.479px] text-center top-[0.41px] w-[229.581px]">What you’re feeling is real. You don’t have to hold this alone.</p>
    </div>
  );
}

function ParagraphMargin() {
  return (
    <div className="relative shrink-0" data-name="Paragraph (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[9.839px] relative size-full">
        <Paragraph20 />
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="h-[226.301px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <ContainerTransform1 />
        <Heading1Margin1 />
        <Paragraph19 />
        <ParagraphMargin />
      </div>
    </div>
  );
}

function Text19() {
  return <div className="bg-gradient-to-r from-[rgba(255,168,202,0)] h-[0.82px] relative shrink-0 to-[rgba(255,168,202,0.7)] w-[52.476px]" data-name="Text" />;
}

function Text20() {
  return (
    <div className="h-[17.219px] relative shrink-0 w-[11.479px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.219px] left-0 not-italic text-[#0a0a0a] text-[11.479px] top-[-0.2px] tracking-[-0.1233px] whitespace-nowrap">🌸</p>
      </div>
    </div>
  );
}

function Text21() {
  return <div className="bg-gradient-to-r from-[rgba(255,168,202,0.7)] h-[0.82px] relative shrink-0 to-[rgba(255,168,202,0)] w-[52.476px]" data-name="Text" />;
}

function Container45() {
  return (
    <div className="h-[40.177px] relative shrink-0 w-[290.256px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6.559px] items-center justify-center pt-[22.958px] relative size-full">
        <Text19 />
        <Text20 />
        <Text21 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Quicksand:Bold',sans-serif] font-bold leading-[22.138px] relative shrink-0 text-[14.759px] text-black whitespace-nowrap">What would help most right now?</p>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0385 18.0385">
        <g id="Icon">
          <path d={svgPaths.p28dbec00} id="Vector" stroke="var(--stroke-0, #EBEEE2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d={svgPaths.p13592340} id="Vector_2" stroke="var(--stroke-0, #EBEEE2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
        </g>
      </svg>
    </div>
  );
}

function OptionCard() {
  return (
    <div className="bg-[#274418] relative rounded-[9.839px] shrink-0 size-[32.797px]" data-name="OptionCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon15 />
      </div>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[17.219px] not-italic relative shrink-0 text-[11.479px] text-black whitespace-nowrap">Help me breathe through this</p>
      </div>
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14.759px] not-italic relative shrink-0 text-[#7d7d7d] text-[9.839px] whitespace-nowrap">3-minute grounding exercise</p>
      </div>
    </div>
  );
}

function OptionCard1() {
  return (
    <div className="flex-[244_0_0] min-w-px relative" data-name="OptionCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph21 />
        <Paragraph22 />
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0385 18.0385">
        <g id="Icon">
          <path d={svgPaths.p1f5b1780} id="Vector" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="drop-shadow-[0px_3.28px_6.559px_rgba(63,89,50,0.1)] relative rounded-[13.119px] shrink-0 w-[290.256px]" style={{ backgroundImage: "linear-gradient(147.669deg, rgb(218, 232, 213) 8.3678%, rgb(249, 243, 236) 112.24%)" }} data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.839px] items-center p-[9.839px] relative size-full">
        <OptionCard />
        <OptionCard1 />
        <Icon16 />
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0385 18.0385">
        <g id="Icon">
          <path d={svgPaths.p1489fa00} id="Vector" stroke="var(--stroke-0, #EBEEE2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
        </g>
      </svg>
    </div>
  );
}

function OptionCard2() {
  return (
    <div className="bg-[#274418] relative rounded-[9.839px] shrink-0 size-[32.797px]" data-name="OptionCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon17 />
      </div>
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[17.219px] not-italic relative shrink-0 text-[11.479px] text-black whitespace-nowrap">I need to talk to someone</p>
      </div>
    </div>
  );
}

function Paragraph24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14.759px] not-italic relative shrink-0 text-[#7d7d7d] text-[9.839px] whitespace-nowrap">Connect with support</p>
      </div>
    </div>
  );
}

function OptionCard3() {
  return (
    <div className="flex-[244_0_0] min-w-px relative" data-name="OptionCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph23 />
        <Paragraph24 />
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0385 18.0385">
        <g id="Icon">
          <path d={svgPaths.p2eb85400} id="Vector" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="drop-shadow-[0px_3.28px_6.559px_rgba(63,89,50,0.1)] relative rounded-[13.119px] shrink-0 w-[290.256px]" style={{ backgroundImage: "linear-gradient(147.669deg, rgb(218, 232, 213) 8.3678%, rgb(249, 243, 236) 112.24%)" }} data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.839px] items-center p-[9.839px] relative size-full">
        <OptionCard2 />
        <OptionCard3 />
        <Icon18 />
      </div>
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0385 18.0385">
        <g id="Icon">
          <path d={svgPaths.p2d351480} id="Vector" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d={svgPaths.p1e46970} id="Vector_2" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d="M15.7837 9.01924H16.5353" id="Vector_3" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d={svgPaths.p433cd40} id="Vector_4" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d="M1.50321 9.01924H2.25482" id="Vector_5" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d="M9.01925 1.50318V2.25478" id="Vector_6" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d={svgPaths.p24f85a60} id="Vector_7" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
          <path d="M9.01925 9.01924V13.5289" id="Vector_8" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
        </g>
      </svg>
    </div>
  );
}

function OptionCard4() {
  return (
    <div className="bg-[#ffd0d0] relative rounded-[9.839px] shrink-0 size-[32.797px]" data-name="OptionCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon19 />
      </div>
    </div>
  );
}

function Paragraph25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[17.219px] not-italic relative shrink-0 text-[11.479px] text-black whitespace-nowrap">This feels like an emergency</p>
      </div>
    </div>
  );
}

function Paragraph26() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14.759px] not-italic relative shrink-0 text-[#7d7d7d] text-[9.839px] whitespace-nowrap">Call emergency services or go to ER</p>
      </div>
    </div>
  );
}

function OptionCard5() {
  return (
    <div className="flex-[244_0_0] min-w-px relative" data-name="OptionCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph25 />
        <Paragraph26 />
      </div>
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[18.039px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0385 18.0385">
        <g id="Icon">
          <path d={svgPaths.p1f5b1780} id="Vector" stroke="var(--stroke-0, #BE004A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.50321" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#fff1f1] drop-shadow-[0px_3.28px_6.559px_rgba(190,0,74,0.12)] relative rounded-[13.119px] shrink-0 w-[290.256px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.839px] items-center p-[9.839px] relative size-full">
        <OptionCard4 />
        <OptionCard5 />
        <Icon20 />
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col gap-[9.839px] items-start relative shrink-0 w-full" data-name="Container">
      <Button3 />
      <Button4 />
      <Button5 />
    </div>
  );
}

function ContainerMargin5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[9.839px] relative size-full">
        <Container47 />
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <ContainerMargin5 />
    </div>
  );
}

function ContainerMargin4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[22.958px] relative size-full">
        <Container46 />
      </div>
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="h-[29.518px] max-w-[245.97959899902344px] relative shrink-0 w-[245.98px]" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[14.759px] left-[122.99px] text-[#9a9a8f] text-[9.839px] text-center top-[-0.41px] w-[245.98px]">This moment has been quietly saved to help understand your patterns over time.</p>
    </div>
  );
}

function ParagraphMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph (margin)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[26.238px] relative size-full">
        <Paragraph27 />
      </div>
    </div>
  );
}

function SosScreen2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[724px] items-start left-0 overflow-clip pb-[32.797px] pt-[52.476px] px-[19.678px] top-0 w-[329.613px]" data-name="SosScreen">
      <Container43 />
      <Container45 />
      <ContainerMargin4 />
      <ParagraphMargin1 />
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[16.399px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.3986 16.3986">
        <g id="Icon">
          <path d={svgPaths.p30ada400} id="Vector" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.36655" />
          <path d={svgPaths.p32aedc00} id="Vector_2" stroke="var(--stroke-0, #3F5932)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.36655" />
        </g>
      </svg>
    </div>
  );
}

function SosScreen3() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex items-center justify-center left-[286.98px] rounded-[13756163px] shadow-[0px_0.82px_2.46px_0px_rgba(0,0,0,0.1),0px_0.82px_1.64px_0px_rgba(0,0,0,0.1)] size-[29.518px] top-[39.36px]" data-name="SosScreen">
      <Icon21 />
    </div>
  );
}

function Container42() {
  return (
    <div className="absolute bg-[#fff5eb] h-[724px] left-0 overflow-clip top-0 w-[329.613px]" data-name="Container">
      <SosScreen />
      <SosScreen1 />
      <SosScreen2 />
      <SosScreen3 />
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="absolute bg-[#e2ecc9] h-[724px] left-0 top-0 w-[329.613px]" data-name="HomeScreen">
      <Container2 />
      <Container27 />
      <Container28 />
      <Container42 />
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute bg-[#e0edc7] h-[724px] left-0 overflow-clip rounded-[36.077px] shadow-[0px_0px_0px_0.82px_rgba(0,0,0,0.05),0px_19.678px_57.395px_0px_rgba(63,89,50,0.35)] top-0 w-[329.613px]" data-name="Container">
      <HomeScreen />
    </div>
  );
}

function ContainerTransform() {
  return (
    <div className="h-[883px] relative shrink-0 w-[402px]" data-name="Container (transform)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container1 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[724px] relative shrink-0 w-[329.609px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <ContainerTransform />
      </div>
    </div>
  );
}

function PhoneFrame() {
  return (
    <div className="h-[748px] relative shrink-0 w-[969px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 969 748' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -71.337 -71.337 0 484.5 224.4)'><stop stop-color='rgba(243,226,232,1)' offset='0'/><stop stop-color='rgba(217,227,194,1)' offset='0.7'/></radialGradient></defs></svg>\")" }} data-name="PhoneFrame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <Container />
      </div>
    </div>
  );
}

export default function InteractiveWellnessAppPrototype() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Interactive Wellness App Prototype">
      <PhoneFrame />
    </div>
  );
}