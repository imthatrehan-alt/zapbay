import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getBrandLogoUrl } from '../../utils/brandLogos';

const BrandMarquee = ({ uniqueBrands }) => {
  
  const validBrands = uniqueBrands.filter((brand) => getBrandLogoUrl(brand) !== null);

  const row1 = validBrands.slice(0, Math.ceil(validBrands.length / 2));
  const row2 = validBrands.slice(Math.ceil(validBrands.length / 2));

  if (validBrands.length === 0) {
    return <div className="text-center py-8 text-gray-500">No brands available</div>;
  }

  return (
    <>
      <div className="relative overflow-hidden flex flex-col gap-y-4 mt-7">
        <div className="absolute inset-y-0 left-0 w-20 lg:w-32 bg-linear-to-r from-bg-light dark:from-bg-dark to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-20 lg:w-32 bg-linear-to-l from-bg-light dark:from-bg-dark to-transparent z-10 pointer-events-none"></div>

        <MarqueeRow items={row1} direction="left" speed="300s" />
        <MarqueeRow items={row2} direction="right" speed="300s" />
      </div>
    </>
  );
};

const BrandItem = ({ brand }) => {
  const [imgError, setImgError] = useState(false);
  const logoUrl = getBrandLogoUrl(brand);

  if (!logoUrl || imgError) return null;

  return (
    <Link
      onClick={() => window.scrollTo(0, 0)}
      to={`/brand/${brand}`}
      className="flex items-center gap-2 cursor-pointer lg:grayscale-15 lg:hover:grayscale-0 lg:opacity-40 lg:hover:opacity-100 transition-all duration-300"
    >
      <img
        src={logoUrl}
        alt={brand}
        className="w-5.5 lg:w-7 h-5.5 lg:h-7 object-contain rounded-md"
        onError={() => setImgError(true)}
        onLoad={() => setImgError(false)}
      />
      <span className="text-lg lg:text-xl font-saira font-bold text-gray-800 dark:text-text-dark tracking-tighter uppercase">
        {brand}
      </span>
    </Link>
  );
};

const MarqueeRow = ({ items, direction, speed }) => {
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="group flex overflow-hidden select-none">
      <div
        className={`flex flex-nowrap gap-16 lg:gap-26 items-center whitespace-nowrap animate-marquee-${direction} group-hover:[animation-play-state:paused]`}
        style={{ animationDuration: speed }}
      >
        {duplicatedItems.map((brand, index) => (
          <BrandItem key={`${brand}-${index}`} brand={brand} />
        ))}
      </div>
    </div>
  );
};

export default BrandMarquee;