import { Button, Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import { GoArrowRight } from "react-icons/go";

interface cardItemProps extends React.HTMLAttributes<HTMLDivElement>{
    title: string;
    description: string;
}

const CardItem = ({title, description}: cardItemProps) => {
  return (
    <div className="lg:max-w-[45vw] max-[1210px]:pb-4 max-lg:pb-8 pb-8">
        <Card className="bg-[#EDEDED]" radius="sm">
            <CardHeader >
               <p className="text-2xl  font-semibold pl-3 pt-3">{title}</p> 
            </CardHeader>
            <CardBody>
                <p className="text-xl">{description}</p>
            </CardBody>
            <CardFooter className="justify-end pt-4">
                <Button isIconOnly className="bg-black text-white" radius="full" size="lg">
                    <GoArrowRight className="text-2xl"/>
                </Button>
            </CardFooter>
        </Card>
    </div>
  )
}

export default CardItem