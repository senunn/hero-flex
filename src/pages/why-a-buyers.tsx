import { Card, CardHeader, Image } from "@heroui/react";
import StepsCard from "../components/steps-card";

const WhyPage = () => {
  return (
    <>
      <div className="pt-16 overflow-visible relative">
        <Card className="w-full" radius="none">
          <CardHeader className="absolute z-20 top-30 flex-col items-center ">
            <h4 className="text-white font-playfair text-7xl text-center w-[60vw] max-md:text-6xl font-bold">
              Steps In Buying A Home with Empire Wealth
            </h4>
          </CardHeader>
          <Image
            removeWrapper
            src="/image-3.jpg"
            radius="none"
            className="w-full h-[60vh] object-cover"
            classNames={{
              wrapper: "w-full h-[60vh] max-w-full !max-w-full overflow-hidden",
            }}
          />
        </Card>
        <div className="lg:absolute w-full lg:top-[50vh] lg:px-32 z-100 pb-10 max-lg:pt-10">
          <div className="flex flex-row flex-wrap max-lg:flex-col max-lg:gap-8 items-center">
            <div className="w-1/3 flex lg:justify-start px-1.5 max-lg:w-[80%] justify-center max-md:mx-2">
              <StepsCard logo="./logo-1.png" completion={1} />
            </div>
            <div className="w-1/3 flex lg:justify-center px-0.5 max-lg:w-[80%] justify-center max-md:mx-2">
              <StepsCard logo="./logo-2.png" completion={2} />
            </div>
            <div className="w-1/3 flex lg:justify-end px-1.5 max-lg:w-[80%] justify-center max-md:mx-2">
              <StepsCard logo="./logo-3.png" completion={3} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhyPage;
