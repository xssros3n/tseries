import { ReactNode, RefObject } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  fullBleed?: boolean;
  sectionRef?: RefObject<HTMLDivElement | null>;
}

export default function Section({
  children,
  className = "",
  id,
  fullBleed = false,
  sectionRef,
}: SectionProps) {
  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative z-10 ${fullBleed ? "" : "px-6 md:px-12 lg:px-16"} ${className}`}
    >
      <div className={fullBleed ? "w-full" : "mx-auto w-full max-w-[1440px]"}>
        {children}
      </div>
    </section>
  );
}
