import type { ReactNode } from "react";
import { useInView } from "../hooks/useInView";

type RevealProps = {
  children: ReactNode;
  /** Delay in milliseconds, used to stagger items in a grid. */
  delay?: number;
  className?: string;
};

/** Fades and slides its children up when they scroll into view. */
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const { elementRef, isInView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={elementRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 motion-reduce:opacity-100 motion-reduce:translate-y-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
