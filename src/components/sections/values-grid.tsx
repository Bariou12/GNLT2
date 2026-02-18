import React from 'react';
import Image from 'next/image';

/**
 * ValuesGrid Component
 * Based on Design Instructions: Clone the values section featuring three columns for 
 * "LA SAGESSE", "L'UNITÉ", and "LA LUMIÈRE", each with its corresponding blue line-art icon, 
 * a bold title, and a descriptive paragraph on a light grey/white background.
 */
const ValuesGrid: React.FC = () => {
  const values = [
    {
      title: "LA SAGESSE",
      description: "L'aspiration à la compréhension profonde et à l'exercice du jugement éclairé",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/wisdom-2.png",
      alt: "Wisdom Icon",
    },
    {
      title: "L'UNITÉ",
      description: "L'engagement envers la fraternité universelle et l'unité parmi les diverses cultures et croyances",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/Unity-3.png",
      alt: "Unity Icon",
    },
    {
      title: "LA LUMIÈRE",
      description: "La quête de la connaissance et de l'illumination intellectuelle et spirituelle",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/Light-4.png",
      alt: "Light Icon",
    },
  ];

  return (
    <section className="bg-[#f2f5f7] py-[100px]">
      <div className="container mx-auto max-w-[1140px] px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-[30px] gap-y-12">
          {values.map((item, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group"
            >
              {/* Icon Container */}
              <div className="mb-6 h-[80px] w-full relative flex justify-center items-center">
                <Image
                  src={item.icon}
                  alt={item.alt}
                  width={80}
                  height={80}
                  style={{ objectFit: 'contain' }}
                  className="transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Title */}
              <h3 className="font-caption text-[18px] font-bold uppercase tracking-wider text-[#333333] mb-4 leading-[1.5]">
                {item.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-[16px] font-light leading-[1.6] text-[#333333] max-w-[280px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesGrid;