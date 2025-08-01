import { Card, CardFooter, Image } from "@heroui/react";
import MainText from "../components/main-text";
import SecondaryText from "../components/secondary-text";
import CardItem from "../components/card-item";
import AccordionItemComp from "../components/accordion";

const exampleItemList = [
  {
    title: "Buyer Advocacy",
    description:
      "We provide a professional service to any home buyer in their property buying experience. Our Services span property research, assisting with options, inspections, price negotiations to the point of buying a home.",
  },
  {
    title: "Negotiation Only",
    description:
      "Our process begins with understanding your goals. Then we search for suitable properties, negotiate the best deal, and assist you throughout the buying process.",
  },
  {
    title: "Strategy Sessions for Road to Wealth",
    description:
      "We are a passionate and experienced team focused on integrity, lifetime client value, and delivering exceptional outcomes for every property buyer.",
  },
  {
    title: "Rental Advocacy",
    description:
      "We are a passionate and experienced team focused on integrity, lifetime client value, and delivering exceptional outcomes for every property buyer.",
  },
];

const About = () => {
  return (
    <div className="mt-10 max-w-full lg:px-32 pt-12">
      <div className="flex justify-between max-lg:flex-col max-lg:w-[80%] max-lg:mx-auto">
        <MainText>Driven by The Passion & Corporate Experience</MainText>
        <SecondaryText className="max-lg:pt-4 lg:content-end ">
          <p className="lg:max-w-[80%] lg:justify-end lg:justify-self-end">
            Highly motivated team with an unwavering commitment to delivering
            exceptional customer outcomes throughout their wealth creation
            journey, by providing property buyers advocacy services
          </p>
        </SecondaryText>
      </div>
      <div className="flex max-lg:flex-col lg:flex-row mt-10 justify-between gap-8 max-[1210px]:gap-4">
        <div className="flex lg:w-1/2 py-8 w-full">
          <Card
            className="relative w-full max-h-screen h-full max-lg:w-[80%] max-lg:mx-auto"
            radius="sm"
          >
            <Image
              src="/image-2.jpg"
              alt="Yellow chair in cozy interior"
              className="w-full h-full object-cover lg:rounded-xl"
              classNames={{ wrapper: "h-full" }}
            />
            <CardFooter className="absolute bottom-0  w-full py-2 flex justify-center z-10 ">
              <div className="m-8 bg-black rounded-2xl p-4">
                <p className="text-3xl font-boldfair text-white max-md:text-center pb-4">
                  Our Core Values
                </p>
                <p className="text-white text-lg max-md:text-center">
                  We aims to allerviate burdens by offering comprehensive
                  guidance and support to our clients
                </p>
              </div>
            </CardFooter>
          </Card>
        </div>
        <div className="pt-8 max-lg:w-[80%] max-lg:mx-auto">
          <CardItem
            title="Integrity"
            description="To us, integrity is everything. We will always strive our best to act with honesty, transparency, and in your best interests. We believe in doing the right thing, every time."
          />
          <CardItem
            title="Care & Lifetime Value"
            description="We want to partner with you in your whole wealth creation life cycle. We want to buy you, your first, fifth and tenth property. And finally, when you have made it, we want to celebrate that success with you."
          />
          <CardItem
            title="We want you to be thrilled"
            description="We want nothing but the best for you. Period. We don’t want to buy you something we won’t buy for ourselves."
          />
        </div>
      </div>
      <div className="flex justify-between max-lg:flex-col py-20 max-lg:w-[80%] max-lg:mx-auto">
        <MainText>Our Core Values</MainText>
        <SecondaryText className="max-lg:pt-4 lg:content-end">
          <p className="lg:max-w-[80%] lg:justify-end lg:justify-self-end">
            Talk about the growing importance of sustainable fashion and its
            impact on the environment.
          </p>
        </SecondaryText>
      </div>
      <div className="max-lg:w-[80%] max-lg:mx-auto">
        <AccordionItemComp itemList={exampleItemList} />
      </div>
    </div>
  );
};

export default About;
