import React, { JSX } from "react";
import { Card } from "../ui/card";
import { Star, Award, Users } from "lucide-react";
import Reveal from "./Reveal";

interface Props {
  achievement: string;
  description: string;
  type?: string;
}

const iconMap: Record<string, JSX.Element> = {
  faculty: <Star className="h-6 w-6 lg:h-8 lg:w-8 text-primary-500 " />,
  industry: <Award className="h-6 w-6 lg:h-8 lg:w-8 text-primary-500" />,
  student: <Users className="h-6 w-6 lg:h-8 lg:w-8 text-primary-500 " />,
};

const AwardCard = ({ achievement, description, type }: Props) => {
  return (
    <Reveal width="fit-content">
      <Card className=" card-luxury flex flex-col gap-2 flex-center ">
        {iconMap[type || "default"]}
        <div className="text-lg lg:text-2xl font-bold">{achievement}</div>
        <div className="text-sm text-muted-foreground">{description}</div>
      </Card>
    </Reveal>
  );
};

export default AwardCard;
