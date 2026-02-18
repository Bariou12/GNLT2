import React from 'react';
import Image from 'next/image';

/**
 * Footer component for the Grande Loge Nationale Togolaise (G∴L∴N∴T∴)
 * Features a primary blue background (#4A90E2), centered gold Masonic icon,
 * and white copyright text.
 */
const Footer: React.FC = () => {
  // Using the primary masonic icon from the assets list
  const masonicIconUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/svgs/912px-Masonic_SquareCompassesG_svg-871x1024-1.png";

  return (
    <footer 
      className="w-full bg-[#4A90E2] flex flex-col items-center justify-center"
      style={{ 
        paddingTop: '60px', 
        paddingBottom: '40px',
        backgroundColor: '#4A90E2' 
      }}
    >
      <div className="container mx-auto flex flex-col items-center">
        {/* Centered Gold Masonic Icon */}
        <div 
          className="mb-4 relative"
          style={{ width: '60px', height: '70px' }}
        >
          <Image
            src={masonicIconUrl}
            alt="Masonic Square and Compasses"
            width={60}
            height={70}
            className="object-contain"
            priority
          />
        </div>

        {/* Copyright Text */}
        <div 
          className="text-center"
          style={{
            color: '#FFFFFF',
            fontFamily: '"Oxygen", sans-serif',
            fontSize: '14px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}
        >
          © 2025 - G∴L∴N∴T∴
        </div>
      </div>
    </footer>
  );
};

export default Footer;