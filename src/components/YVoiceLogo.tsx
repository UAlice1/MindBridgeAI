import { Box } from '@chakra-ui/react';

interface YVoiceLogoProps {
  variant?: 'full' | 'icon';
  height?: number;
  onClick?: () => void;
}

/**
 * YVoice Official Logo Component
 * 
 * The official YVoice logo features:
 * - Head with heart symbol (mental health awareness)
 * - Supporting hand (community support)  
 * - "YVoice" wordmark
 * - Tagline: "Be Heard. Get Support. Live Better."
 * 
 * Colors:
 * - Dark Green: #0D5F4E (primary)
 * - Gold/Yellow: #F4B942 (accent)
 * 
 * @param variant - 'full' (complete logo with tagline) or 'icon' (head icon only)
 * @param height - Height in pixels (width auto-scales proportionally)
 * @param onClick - Optional click handler for navigation
 */
export function YVoiceLogo({ 
  variant = 'full', 
  height = 50,
  onClick 
}: YVoiceLogoProps) {
  
  // Official YVoice logo files
  // TODO: Save actual logo image as /logo-yvoice.png and /logo-yvoice-icon.png in public/ folder
  const logoSrc = variant === 'full' 
    ? '/logo-yvoice.png' 
    : '/logo-yvoice-icon.png';
  
  const altText = variant === 'full'
    ? 'YVoice - Be Heard. Get Support. Live Better.'
    : 'YVoice';

  return (
    <Box
      as="img"
      src={logoSrc}
      alt={altText}
      height={`${height}px`}
      width="auto"
      cursor={onClick ? 'pointer' : 'default'}
      onClick={onClick}
      transition="transform 0.2s ease"
      _hover={onClick ? { 
        transform: 'scale(1.05)',
        filter: 'brightness(1.1)'
      } : undefined}
      objectFit="contain"
      loading="lazy"
    />
  );
}

/**
 * Fallback Logo (SVG) until actual images are saved
 * This creates a simple temporary logo that can be replaced
 */
export function YVoiceLogoFallback({ 
  height = 50,
  onClick 
}: { 
  height?: number; 
  onClick?: () => void;
}) {
  return (
    <Box
      cursor={onClick ? 'pointer' : 'default'}
      onClick={onClick}
      transition="transform 0.2s"
      _hover={onClick ? { transform: 'scale(1.05)' } : undefined}
    >
      <svg 
        width={height * 2.5} 
        height={height} 
        viewBox="0 0 500 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Head with heart */}
        <g transform="translate(20, 30)">
          {/* Head silhouette */}
          <path
            d="M 60,20 Q 40,10 30,30 L 30,80 Q 30,100 40,110 L 60,120 L 70,110 Q 80,100 80,80 L 80,30 Q 70,10 60,20 Z"
            fill="#0D5F4E"
          />
          {/* Heart in head */}
          <path
            d="M 50,45 C 50,40 53,37 56,37 C 59,37 62,40 62,45 C 62,40 65,37 68,37 C 71,37 74,40 74,45 C 74,55 62,65 62,65 C 62,65 50,55 50,45 Z"
            fill="white"
          />
          {/* Supporting hand */}
          <path
            d="M 10,100 Q 0,95 0,110 L 20,120 L 70,120 L 80,115 L 85,120 L 20,130 Q 10,125 10,100 Z"
            fill="#F4B942"
          />
        </g>
        
        {/* YVoice text */}
        <text x="150" y="80" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="60" fill="#0D5F4E">
          YVoice
        </text>
        
        {/* Tagline */}
        <text x="150" y="110" fontFamily="Arial, sans-serif" fontSize="16" fill="#0D5F4E">
          Be Heard. Get Support. Live Better.
        </text>
      </svg>
    </Box>
  );
}

// Export brand colors for use throughout the app
export const brandColors = {
  primary: '#0D5F4E',   // Dark green
  accent: '#F4B942',    // Gold/yellow
  light: '#E8F5F4',     // Light green tint
  white: '#FFFFFF',
};
