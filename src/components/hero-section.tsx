interface heroSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  fullWidth?: boolean;
  textWidth?: boolean;
}

const HeroSection = ({ fullWidth, textWidth, ...rest }: heroSectionProps) => {
  return (
    <div
      className={`${
        textWidth
          ? "max-w-full lg:pl-32 max-lg:px-0 max-md:px-0 max-sm:px-0"
          : ""
      } ${
        fullWidth
          ? "justify-center max-lg:text-center pl-32 max-lg:px-32 max-md:px-16 max-sm:px-8 w-full"
          : ""
      }  ${rest.className ?? ""}`}
    >
      {rest.children}
    </div>
  );
};

export default HeroSection;
