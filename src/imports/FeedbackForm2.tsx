import svgPaths from "./svg-gfxpw2rkh0";

function ButtonText() {
  return (
    <div className="bg-[#4754fa] box-border content-stretch flex gap-2 items-center justify-center px-6 py-2 relative rounded-lg shrink-0" data-name="Button / Text">
      <div className="flex flex-col font-['Suisse_Int\'l:Book',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[16px] text-nowrap tracking-[0.5px]">
        <p className="leading-[1.4] whitespace-pre">Submit</p>
      </div>
    </div>
  );
}

function Frame2131329907() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div className="h-6 relative shrink-0 w-[140.112px]" data-name="Logo">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 141 24">
          <g id="Logo">
            <path d={svgPaths.pd8c8b70} fill="var(--fill-0, black)" />
            <path d={svgPaths.pda165f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p26dd4a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p4d89700} fill="var(--fill-0, black)" />
            <path d={svgPaths.pf530a80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p306f7100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1ab5f800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p174948b1} fill="var(--fill-0, black)" />
            <path d={svgPaths.p213d4cf0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2ed38e80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3d2df80} fill="var(--fill-0, black)" />
            <path d={svgPaths.pa628980} fill="var(--fill-0, black)" />
          </g>
        </svg>
      </div>
      <ButtonText />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col gap-6 items-start justify-start leading-[0] not-italic relative shrink-0 text-[#000000]" data-name="Title">
      <div className="flex flex-col font-['Suisse_Int\'l:Book',_sans-serif] justify-center min-w-full relative shrink-0 text-[26px] tracking-[-0.8px]" style={{ width: "min-content" }}>
        <p className="leading-[1.1]">County Contractors Website - Copy feedback</p>
      </div>
      <div className="flex flex-col font-['Suisse_Int\'l:Regular',_sans-serif] justify-center relative shrink-0 text-[16px] tracking-[0.5px] w-[640px]">
        <p className="leading-[1.4]">Please review each section and provide your feedback. You can accept the current copy, rewrite its or flag it for internal review.</p>
      </div>
    </div>
  );
}

function Check() {
  return (
    <div className="relative shrink-0 size-6" data-name="check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="check">
          <mask height="24" id="mask0_1_915" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_1_915)">
            <path d={svgPaths.p217bb200} fill="var(--fill-0, #E3FFE7)" id="check_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function RequestNavigationItem() {
  return (
    <div className="bg-[#27d671] box-border content-stretch flex flex-col gap-2.5 items-center justify-center p-[4px] relative rounded-3xl shrink-0" data-name="Request navigation item">
      <Check />
    </div>
  );
}

function RequestNavigation() {
  return (
    <div className="content-stretch flex gap-1.5 items-center justify-start relative shrink-0" data-name="Request navigation">
      {[...Array(20).keys()].map((_, i) => (
        <RequestNavigationItem key={i} />
      ))}
    </div>
  );
}

function Progress() {
  return (
    <div className="content-stretch flex font-['Suisse_Int\'l:Regular',_sans-serif] gap-1 items-center justify-start leading-[0] not-italic relative shrink-0 text-[#666666] text-[12px] text-nowrap tracking-[0.5px]" data-name="Progress">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">1</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">of 8 sections completed</p>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-full" data-name="Navigation">
      <RequestNavigation />
      <Progress />
    </div>
  );
}

function TopNavigation() {
  return (
    <div className="relative shrink-0 w-full" data-name="Top navigation">
      <div aria-hidden="true" className="absolute border-[#dddddd] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-8 items-start justify-start pb-8 pt-10 px-28 relative w-full">
          <Frame2131329907 />
          <Title />
          <Navigation />
        </div>
      </div>
    </div>
  );
}

function Frame2131329880() {
  return (
    <div className="content-stretch flex gap-2 items-end justify-start relative shrink-0 w-full">
      <div className="font-['Suisse_Int\'l:Medium',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#121212] text-[14px] text-nowrap tracking-[0.5px]">
        <p className="leading-[1.4] whitespace-pre">Add flags</p>
      </div>
    </div>
  );
}

function TextFieldContainer() {
  return (
    <div className="bg-neutral-50 h-[135px] relative rounded-lg shrink-0 w-full" data-name="Text field container">
      <div aria-hidden="true" className="absolute border border-[#2d2d2d] border-solid inset-0 pointer-events-none rounded-lg" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex gap-2.5 h-[135px] items-start justify-start p-[12px] relative w-full">
          <div className="basis-0 font-['Suisse_Int\'l:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#000000] text-[16px] tracking-[0.5px]">
            <p className="leading-[1.4]">Years of experience in the industry with a track record of excellence across services|</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextFieldEditable() {
  return (
    <div className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full" data-name="Text field Editable">
      <Frame2131329880 />
      <TextFieldContainer />
    </div>
  );
}

function OriginalCopyGroup3() {
  return (
    <div className="content-stretch flex flex-col gap-2.5 items-end justify-start relative shrink-0 w-full" data-name="Original copy group 3">
      <TextFieldEditable />
    </div>
  );
}

function Frame2131329874() {
  return (
    <div className="content-stretch flex flex-col gap-6 items-start justify-start relative shrink-0 w-full">
      <OriginalCopyGroup3 />
    </div>
  );
}

function Icons() {
  return (
    <div className="relative shrink-0 size-5" data-name="Icons">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons">
          <mask height="20" id="mask0_1_574" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_1_574)">
            <path d={svgPaths.p1a6828c0} fill="var(--fill-0, white)" id="check" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonLeftIcon() {
  return (
    <div className="bg-[#4754fa] relative rounded-lg shrink-0 w-full" data-name="Button / Left icon">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex gap-2 items-center justify-center pl-2 pr-3 py-2 relative w-full">
          <Icons />
          <div className="flex flex-col font-['Suisse_Int\'l:Book',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[16px] text-nowrap tracking-[0.5px]">
            <p className="leading-[1.4] whitespace-pre">Submit</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame2131329872() {
  return (
    <div className="box-border content-stretch flex flex-col gap-6 items-start justify-start px-0 py-4 relative shrink-0 w-[576.072px]">
      <div className="font-['Suisse_Int\'l_Mono:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#000000] text-[16px] text-nowrap tracking-[-0.5px]">
        <p className="leading-[1.4] whitespace-pre">Additional feedback</p>
      </div>
      <Frame2131329874 />
      <div className="h-0 relative shrink-0 w-full" data-name="UI divider">
        <div className="absolute inset-[-0.5px_-0.09%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 578 2">
            <path d="M1 1H577.072" id="UI divider" stroke="var(--stroke-0, #DDDDDD)" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <ButtonLeftIcon />
    </div>
  );
}

function SectionAndContent() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section and content">
      <div className="relative size-full">
        <div className="box-border content-stretch flex gap-16 items-start justify-start px-28 py-8 relative w-full">
          <Frame2131329872 />
        </div>
      </div>
    </div>
  );
}

function Icons1() {
  return (
    <div className="relative shrink-0 size-5" data-name="Icons">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons">
          <mask height="20" id="mask0_1_566" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_1_566)">
            <path d={svgPaths.p1fcb3f20} fill="var(--fill-0, #AFAFAF)" id="arrow_back" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonLeftIcon1() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2 items-center justify-center pl-2 pr-3 py-2 relative rounded-lg w-[118px]" data-name="Button / Left icon">
      <div aria-hidden="true" className="absolute border border-[#f0f0f2] border-solid inset-0 pointer-events-none rounded-lg" />
      <Icons1 />
      <div className="flex flex-col font-['Suisse_Int\'l:Book',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#afafaf] text-[16px] text-nowrap tracking-[0.5px]">
        <p className="leading-[1.4] whitespace-pre">Previous</p>
      </div>
    </div>
  );
}

function Frame2131329868() {
  return (
    <div className="content-stretch flex font-['Suisse_Int\'l:Regular',_sans-serif] gap-1 items-center justify-start leading-[0] not-italic relative shrink-0 text-[#666666] text-[12px] text-nowrap tracking-[0.5px]">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">Section</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">1</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">of 8</p>
      </div>
    </div>
  );
}

function Icons2() {
  return (
    <div className="relative size-5" data-name="Icons">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons">
          <mask height="20" id="mask0_1_562" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_1_562)">
            <path d={svgPaths.p32441400} fill="var(--fill-0, #121212)" id="arrow_forward" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonRightIcon() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2 items-center justify-center pl-3 pr-2 py-2 relative rounded-lg w-[118px]" data-name="Button / Right icon">
      <div aria-hidden="true" className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-lg" />
      <div className="flex flex-col font-['Suisse_Int\'l:Book',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#000000] text-[16px] text-nowrap tracking-[0.5px]">
        <p className="leading-[1.4] whitespace-pre">Next</p>
      </div>
      <div className="flex h-[20.038px] items-center justify-center relative shrink-0 w-[20.038px]">
        <div className="flex-none rotate-[0.108deg]">
          <Icons2 />
        </div>
      </div>
    </div>
  );
}

function BottomNavigation() {
  return (
    <div className="relative shrink-0 w-full" data-name="Bottom navigation">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex gap-[449px] items-center justify-start px-28 py-10 relative w-full">
          <div className="flex h-[38.614px] items-center justify-center relative shrink-0 w-[118.072px]">
            <div className="flex-none rotate-[359.892deg]">
              <ButtonLeftIcon1 />
            </div>
          </div>
          <Frame2131329868 />
          <div className="flex h-[38.614px] items-center justify-center relative shrink-0 w-[118.072px]">
            <div className="flex-none rotate-[359.892deg]">
              <ButtonRightIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeedbackForm2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-start left-0 top-0 w-[1440.14px]" data-name="Feedback form-2">
      <TopNavigation />
      <SectionAndContent />
      <BottomNavigation />
    </div>
  );
}

export default function FeedbackForm3() {
  return (
    <div className="bg-[#ffffff] relative size-full" data-name="Feedback form-2">
      <FeedbackForm2 />
    </div>
  );
}