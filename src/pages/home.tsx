import { Button, Image } from "@heroui/react";
import SecondaryText from "../components/secondary-text";
import { GoArrowRight } from "react-icons/go";
import MainText from "../components/main-text";
import { HiSquaresPlus } from "react-icons/hi2";
import HeroSection from "../components/hero-section";

const Home = () => {
  return (
    <div className="flex lg:justify-between max-lg:flex-col max-lg:items-center">
        <HeroSection textWidth className="w-[80%] pt-12">
        <div className="max-w-full">
          <div className="lg:max-w-[510px] max-lg:max-w-full">
            <MainText> Empowering You to Buy Your Dream Home</MainText>
          </div>
          <div className="lg:max-w-[510px] mt-4">
            <SecondaryText>
              Experience the peace of mind having trusted professional by your
              side during the home buying process
            </SecondaryText>
          </div>
          <div className="flex py-10 pl-1 gap-4 flex-wrap sm:flex-row flex-col max-lg:justify-center">
            <Button
              href="#"
              variant="flat"
              className="bg-black text-white"
              radius="full"
              endContent={<GoArrowRight />}
            >
              Contact Us
            </Button>
            <Button
              href="#"
              variant="bordered"
              className="bg-white text-black border-black border-1"
              radius="full"
              endContent={<HiSquaresPlus />}
            >
              Our Founder
            </Button>
          </div>
          <SecondaryText> Our Founder Has Featured On</SecondaryText>
          <div className="flex gap-8 py-8 max-lg:justify-center">
            <p className="font-playfair text-5xl">CEO</p>
            <div className="flex flex-col items-center justify-center">
              <p className="font-boldfair text-l">ECONOMIC</p>
              <p className="font-boldfair text-l">INSIDER</p>
            </div>
          </div>
        </div>

        </HeroSection>
      
      <Image
        src="/image-1.png"
        alt="Dream Home"
        className="w-full"
        classNames={{ wrapper: "w-full !max-w-full" }}
        radius="none"
      />
    </div>
  );
};

export default Home;
