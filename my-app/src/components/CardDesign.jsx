import React from "react";
import Image from "next/image";

const CardDesign = ({ img, id, title, description }) => {
  return (
    <div className="border p-4 rounded-lg shadow-md w-[300px]">
      <Image
        src={img}
        alt={title}
        className="w-full h-48 object-cover rounded-md"
      />
      <h2 className="text-lg font-bold mt-3">{title}</h2>
      <p className="text-gray-600 text-sm mt-2">{description}</p>
    </div>
  );
};

export default CardDesign;
