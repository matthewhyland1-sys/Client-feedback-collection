import svgPaths from "./svg-uonu790i09";

function Icons() {
  return (
    <div className="relative shrink-0 size-5" data-name="Icons">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons">
          <mask height="20" id="mask0_2_1409" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_2_1409)">
            <path d={svgPaths.p1a6828c0} fill="var(--fill-0, white)" id="check" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function ButtonLeftIcon() {
  return (
    <div className="bg-[#27d671] relative rounded-lg size-full" data-name="Button / Left icon">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex gap-2 items-center justify-center pl-2 pr-3 py-2 relative size-full">
          <Icons />
          <div className="flex flex-col font-['Suisse_Int\'l:Book',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[16px] text-nowrap tracking-[0.5px]">
            <p className="leading-[1.4] whitespace-pre">Approved content</p>
          </div>
        </div>
      </div>
    </div>
  );
}