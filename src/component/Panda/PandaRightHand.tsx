import type { CoveringEyesProps } from "../../types/Types";

function PandaRightHand({ isCoveringEyes }: CoveringEyesProps) {
  return (
    <div
      className={`w-5 h-10 bg-primary rounded-b-2xl absolute right-4 z-20 transition-all duration-300 ease-out ${
        isCoveringEyes
          ? "top-[-20%] rotate-125 right-[50%] translate-x-10 h-15"
          : "top-0"
      }`}></div>
  );
}

export default PandaRightHand;
