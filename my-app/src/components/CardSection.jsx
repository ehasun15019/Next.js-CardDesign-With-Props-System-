import React from "react";
import CardDesign from "./CardDesign";
import { card } from "@/assets/assets";

const CardSection = () => {
  return (
    <div className="flex gap-3 mt-5">
      {card.map((item) => (
        <CardDesign
          key={item.id}
          id={item.id}
          img={item.img}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
};

export default CardSection;
