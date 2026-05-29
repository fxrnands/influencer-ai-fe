import { type ReactNode } from "react";

interface SectionEyebrowProps {
  children: ReactNode;
  className: string;
}

export function SectionEyebrow({ children, className }: SectionEyebrowProps) {
  return <p className={`font-sans text-xs font-medium uppercase ${className}`}>{children}</p>;
}
