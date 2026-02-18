import React from 'react';
import { ExternalLink } from 'lucide-react';

const MissionStatement: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-[80px] lg:py-[100px]">
      {/* Background Watermark */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center"
        style={{
          backgroundImage: `url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/svgs/912px-Masonic_SquareCompassesG_svg-871x1024-1.png')`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '400px',
          opacity: 0.04,
        }}
      />

      <div className="container relative z-10">
        <div className="flex flex-col items-center text-center max-w-[850px] mx-auto px-4">
          
          {/* Top Heading */}
          <h2 className="font-sans text-[13px] font-bold uppercase tracking-[0.1em] text-[#333333] mb-6">
            Nous œuvrons pour l'harmonie, pas pour la discorde.
          </h2>

          {/* Main Philosophical Heading */}
          <h1 className="font-serif text-[32px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.2] text-[#4a90e2] mb-8">
            Sous l'équerre et le compas… <br aria-hidden="true" />
            s'éveille la Sagesse.
          </h1>

          {/* Descriptive Text */}
          <p className="font-sans text-[16px] lg:text-[17px] font-light leading-[1.6] text-[#333333] mb-10 max-w-[720px]">
            En naviguant dans un monde dominé par le matérialisme et les conflits, 
            nous cultivons la fraternité et l'unité comme antidotes à la division.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <a 
              href="https://glnt.tg/textes-fondamentaux/" 
              className="inline-flex items-center justify-center px-6 py-[10px] border-[1.5px] border-[#4a90e2] text-[#4a90e2] font-sans text-[13px] font-bold uppercase tracking-wide transition-all duration-300 hover:bg-[#4a90e2] hover:text-white"
            >
              <ExternalLink size={14} className="mr-2 stroke-[2.5]" />
              Lire les textes fondamentaux
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MissionStatement;