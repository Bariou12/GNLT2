import React from 'react';
import Image from 'next/image';

/**
 * HeroSlider component cloning the hero carousel section.
 * Features:
 * - High-quality background image with dark overlay.
 * - Yellow "Assemblée Générale" button-style label.
 * - White bold headings for event title and date.
 * - Circular organization logo.
 */
export default function HeroSlider() {
  // Assets from provided list
  const backgroundImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/banner-01-5.jpg";
  const logoImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/cropped-logo-1-1.png";

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          transition: 'background 0.3s, border 0.3s, border-radius 0.3s, box-shadow 0.3s'
        }}
      >
        <div 
          className="absolute inset-0" 
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} 
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 container h-full flex flex-col justify-center items-start px-4 md:px-0">
        <div className="max-w-[1140px] w-full mx-auto">
          {/* Tag / Label */}
          <div className="mb-6">
            <a 
              href="#" 
              className="inline-block bg-[#E6B54A] text-black font-display font-bold text-[14px] px-3 py-1.5 uppercase tracking-wide rounded-sm"
              style={{ borderRadius: '2px' }}
            >
              Assemblée Générale
            </a>
          </div>

          {/* Main Title */}
          <h1 className="hero-title mb-4 max-w-[850px] text-white">
            Assemblée Générale Solennelle d’Installation de la Grande Loge Nationale Togolaise
          </h1>

          {/* Date Heading */}
          <h2 className="hero-subtitle mb-10 text-white font-display font-medium text-[24px]">
            Date : 18 janvier 2025
          </h2>

          {/* Bottom Organization Logo Area */}
          <div className="mt-8 flex items-center">
            <div className="relative w-[150px] h-[150px] md:w-[180px] md:h-[180px]">
              <Image 
                src={logoImage} 
                alt="GLNT Logo" 
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>


    </section>
  );
}