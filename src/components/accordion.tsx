import { Accordion, AccordionItem, Button } from "@heroui/react";
import { GoArrowRight } from "react-icons/go";

type accordionItemData = {
  title: string;
  description: string;
};


interface accordionItemProps {
  itemList: accordionItemData[];
}

export const AccordionButton = () => {
  return (
    <Button
      isIconOnly
      radius="full"
      size="lg"
      className="text-black bg-[#E9E9E9]"
    >
    <GoArrowRight className="text-2xl" />

    </Button>
  );
};

const AccordionItemComp = ({ itemList }: accordionItemProps) => {
    
  return (
    <Accordion>
      {itemList.map((item, index) => (
        <AccordionItem key={index} aria-label={item.title} title={<p className="text-xl md:text-2xl lg:text-3xl xl:text-3xl ">{item.title}</p>} indicator={<AccordionButton />}>
            <p className="lg:max-w-[80%] lg:justify-self-start">          {item.description}
</p>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default AccordionItemComp;
