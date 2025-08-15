import { Calendar, FileText, Users } from "lucide-react";
import React, { JSX } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";

interface Props {
  title: string;
  detail: string;
  btn: string;
  type?: string;
}

const iconMap: Record<string, JSX.Element> = {
  tour: <Calendar className="h-8 w-8 text-primary-500 mx-auto mb-4" />,
  brochure: <FileText className="h-8 w-8 text-primary-500 mx-auto mb-4" />,
  student: <Users className="h-8 w-8 text-primary-500 mx-auto mb-4" />,
};

const CTACard = ({ title, detail, btn, type }: Props) => {
  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
      <CardContent className="p-6 text-center">
        {iconMap[type || "default"]}
        <h3 className="font-semibold mb-2">{title}</h3>
        <p className="text-sm text-white/80 mb-4">{detail}</p>
        <Button
          variant="outline"
          size="sm"
          className="border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-primary"
        >
          {btn}
        </Button>
      </CardContent>
    </Card>
  );
};

export default CTACard;
