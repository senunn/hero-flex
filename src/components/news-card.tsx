import { Button, Card, CardFooter, Image } from "@heroui/react";
import { useState } from "react";

interface newsCardProps  {
    title: string;
    description: string;
    image ?: string;
}

const NewsCard = ({title, description, image}: newsCardProps) => {

    const [expanded, setExpanded] = useState(false);

    const toggleExpanded = () => setExpanded(!expanded);

  return (
    <Card className="max-w-[500px] bg-[#D9D9D9]">
      <Image
        src={image}
        className="object-cover"
        height={500}
        width={500}
        radius="none"
      />
      <CardFooter className="bg-black p-6">
        <div className="flex flex-col">
          <p className="text-white text-2xl pb-3 ">{title}</p>
          <p className={`transition-all ${
            expanded ? "line-clamp-none"
            : "line-clamp-2"
          } text-sm text-white`}>
            {description}
          </p>
          {description.length > 100 && (
            <Button
          size="sm"
          variant="light"
          className="text-amber-200 p-0 h-auto justify-start text-medium underline"
          onPress={toggleExpanded}
          data-hover={false}
          radius="none"
          >
            {expanded ? "Read less" : "Read more"}
          </Button>
          )}         
        </div>
      </CardFooter>
    </Card>
  );
};

export default NewsCard;
