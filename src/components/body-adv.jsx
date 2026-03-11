// BodyAdvSimple.jsx
import React from 'react';

const BodyAdv = () => {
  const airlines = [
    { image: "/images/adv1.png" },
    { image: "/images/adv2.png" },
    { image: "/images/adv3.png" },
    { image: "/images/adv 4.png" },
    { image: "/images/adv5.png" }
  ];

  return (
    <div className="w-full bg-white py-10 px-40">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-10">
          {airlines.map((airline, index) => (
            <div key={index} className="cursor-pointer">
              <img 
                src={airline.image} 
                alt={`airline-${index}`} 
                className="transition-all duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BodyAdv;