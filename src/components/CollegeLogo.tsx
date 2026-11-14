import React from 'react';

interface CollegeLogoProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'width' | 'height'> {
  size?: number | string;
  variant?: 'monochrome' | 'gold' | 'white';
}

export default function CollegeLogo({
  className = '',
  size = 48,
  variant = 'monochrome',
  style,
  ...props
}: CollegeLogoProps) {
  const variantStyle: React.CSSProperties = variant === 'white'
    ? { backgroundColor: '#fff', borderRadius: '50%', padding: '5px' }
    : variant === 'gold'
      ? { filter: 'sepia(1) saturate(1.5) hue-rotate(5deg)' }
      : { mixBlendMode: 'multiply' };

  return (
    <img
      src="/logo.png"
      alt="H.M. College of Science and Technology, Manjeri logo"
      width={size}
      height={size}
      className={className}
      style={{ objectFit: 'contain', ...variantStyle, ...style }}
      {...props}
    />
  );
}
