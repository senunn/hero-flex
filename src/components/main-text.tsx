import { cn } from "@heroui/react";
import { type ReactNode } from "react";

interface mainTextChildren {
  children: ReactNode;
  className?: string;
}

const MainText = ({ children, className }: mainTextChildren) => {
  return (
    <p
      className={cn(
        "text-4xl leading-tight sm:text-4xl sm:leading-snug md:text-5xl md:leading-[56px] lg:text-5xl lg:leading-[56px] xl:text-7xl xl:leading-[72px] font-boldfair place-content-center max-lg:text-center font-bold",
        className
      )}
    >
      {children}
    </p>
  );
};

export default MainText;
