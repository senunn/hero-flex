import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Image,
  Progress,
} from "@heroui/react";

interface stepcsCardProps {
  logo: string;
  completion: 1 | 2 | 3;
  title ?: string;
  description ?: string;
}

const StepsCard = ({ logo, completion }: stepcsCardProps) => {
  return (
    <div>
      <Card className="max-w-[450px] p-4" shadow="lg">
        <CardHeader className="flex gap-3">
          <Image src={logo} width={60} height={60} alt="logo-1" radius="sm" />
          <div className="flex font-semibold text-2xl pb-4">
            <p className="text-black max-w-[150px]">Discovery & Agreement</p>
          </div>
        </CardHeader>
        <CardBody>
          <p className="text-black text-xl py-3">
            Initial consultation, requirement identification and agreement.
          </p>
        </CardBody>
        <CardFooter>
          <div className="flex flex-row gap-1 w-full">
            <Progress
              aria-label="Loading..."
              size="md"
              value={completion >= 1 ? 100 : 0}
              color={completion >= 1 ? "success" : "default"}
              classNames={{
                track: 
                completion >= 1
                    ? "border-3 border-success-50 rounded-sm"
                    : "border-3 rounded-md ",
              }}
            />
            <Progress
              aria-label="Loading..."
              size="md"
              value={completion >= 2 ? 100 : 0}
              color={completion >= 2 ? "success" : "default"}
              classNames={{
                track: 
                completion >= 2
                    ? "border-3 border-success-50 rounded-sm"
                    : "border-3 rounded-md border-white/70",
              }}
            />
            <Progress
              aria-label="Loading..."
              size="md"
              value={completion >= 3 ? 100 : 0}
              color={completion >= 3 ? "success" : "default"}
              classNames={{
                track:
                  completion >= 3
                    ? "border-3 border-success-50 rounded-sm"
                    : "border-3 rounded-md border-white/70",
              }}
            />
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default StepsCard;
