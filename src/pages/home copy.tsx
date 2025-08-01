import { Button, Image } from '@heroui/react';
import Container from '../components/container';
import { GoArrowRight } from 'react-icons/go';
import { HiSquaresPlus } from 'react-icons/hi2';
import MainText from '../components/main-text';
import SecondaryText from '../components/secondary-text';
import HeroSection from '../components/hero-section';

const Home = () => {
    return (
        <Container className="sm:mr-8 md:mr-16 lg:mr-0 mr-4 w-full">
            <div className="flex justify-between gap-10">
                <HeroSection>
                    <div className="lg:max-w-[510px]">
                        <MainText> Empowering You to Buy Your Dream Home</MainText>
                    </div>
                    <div className="lg:max-w-[510px]">
                        <SecondaryText>
                            Experience the peace of mind having trusted professional by your side
                            during the home buying process
                        </SecondaryText>
                    </div>
                    <div className="flex py-10 pl-1 gap-4 flex-wrap sm:flex-row flex-col max-lg:justify-center">
                        <Button
                            href="#"
                            variant="flat"
                            className="bg-black text-white"
                            radius="full"
                            endContent={<GoArrowRight />}>
                            Contact Us
                        </Button>
                        <Button
                            href="#"
                            variant="bordered"
                            className="bg-white text-black border-black border-1"
                            radius="full"
                            endContent={<HiSquaresPlus />}>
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
                </HeroSection>
                <Image
                    src="/image-1.png"
                    alt="Dream Home"
                    className="relative object-cover w-[100vw] max-w-[60%] h-full"
                    radius="none"
                    classNames={{
                        wrapper: 'h-full w-[100vw] !max-w-[60%]'
                    }}
                />
            </div>
        </Container>
    );
};

export default Home;
