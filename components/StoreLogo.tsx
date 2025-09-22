import React from 'react';
import { BuildingStorefrontIcon } from './Icon';

interface StoreLogoProps {
  storeName: string;
  className?: string;
}

const TescoLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="50" fill="#00539F" rx="5"/>
        <text x="50" y="30" fontFamily="Arial, sans-serif" fontSize="20" fill="white" textAnchor="middle" fontWeight="bold">TESCO</text>
    </svg>
);

const SainsburysLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="50" fill="#F07F00" rx="5"/>
        <text x="50" y="30" fontFamily="Arial, sans-serif" fontSize="16" fill="white" textAnchor="middle" fontWeight="bold">Sainsbury's</text>
    </svg>
);

const AsdaLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="50" fill="#43B02A" rx="5"/>
        <text x="50" y="30" fontFamily="Arial, sans-serif" fontSize="20" fill="white" textAnchor="middle" fontWeight="bold">ASDA</text>
    </svg>
);

const MorrisonsLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
     <svg {...props} viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="50" fill="#FFC107" rx="5"/>
        <text x="50" y="30" fontFamily="Arial, sans-serif" fontSize="16" fill="#006430" textAnchor="middle" fontWeight="bold">Morrisons</text>
    </svg>
);

const LidlLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="50" fill="#0050A0" rx="5"/>
        <text x="50" y="30" fontFamily="Arial, sans-serif" fontSize="20" fill="white" textAnchor="middle" fontWeight="bold">LIDL</text>
    </svg>
);

const AldiLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="50" fill="#003580" rx="5"/>
        <text x="50" y="30" fontFamily="Arial, sans-serif" fontSize="20" fill="white" textAnchor="middle" fontWeight="bold">ALDI</text>
    </svg>
);

export const StoreLogo: React.FC<StoreLogoProps> = ({ storeName, className }) => {
  const normalizedName = storeName.toLowerCase();

  if (normalizedName.includes('tesco')) {
    return <TescoLogo className={className} />;
  }
  if (normalizedName.includes('sainsbury')) {
    return <SainsburysLogo className={className} />;
  }
  if (normalizedName.includes('asda')) {
    return <AsdaLogo className={className} />;
  }
  if (normalizedName.includes('morrisons')) {
    return <MorrisonsLogo className={className} />;
  }
   if (normalizedName.includes('lidl')) {
    return <LidlLogo className={className} />;
  }
   if (normalizedName.includes('aldi')) {
    return <AldiLogo className={className} />;
  }

  return <BuildingStorefrontIcon className={className} />;
};
