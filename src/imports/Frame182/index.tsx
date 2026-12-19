import imgImage3 from "./8d763957ccdcf10406b50be2a10a4f360e99ad0c.png";
import imgImage4 from "./71d4b9b86dc0286fa947e8491ef212c418796bfa.png";

export default function Frame() {
  return (
    <div className="relative size-full">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[150px] not-italic text-[14px] text-black text-center top-[410px] w-[276px]">What you’re feeling is real. You are not alone. You don’t have to hold this by yourself right now.</p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium_Italic',sans-serif] font-medium italic leading-[0] left-[calc(50%-4.73px)] text-[0px] text-black text-center top-[305px] w-[301px]">
        <span className="font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] text-[24px]">You did the right thing.</span>
        <span className="leading-[normal] text-[20px]">{` `}</span>
      </p>
      <div className="absolute flex items-center justify-center left-[80px] size-[230.468px] top-0">
        <div className="flex-none rotate-[-32.3deg]">
          <div className="relative size-[167.053px]" data-name="image 3">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
          </div>
        </div>
      </div>
      <div className="absolute left-[80px] size-[141px] top-[141px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[normal] left-[150.5px] text-[#e36d9b] text-[20px] text-center top-[337px] w-[225px]">reaching out matters.</p>
    </div>
  );
}