import React from 'react';
import { Img, staticFile } from 'remotion';
import { ASSETS } from '../theme';

export interface BrandIconProps {
  size?: number;
  borderRadius?: number;
  shadow?: boolean;
}

export const BrandIcon: React.FC<BrandIconProps> = ({
  size = 32,
  borderRadius,
  shadow = false,
}) => {
  const radius = borderRadius ?? Math.round(size * 0.24);

  return (
    <Img
      src={staticFile(ASSETS.icon)}
      alt="LiveMix"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        objectFit: 'contain',
        display: 'block',
        flexShrink: 0,
        boxShadow: shadow ? '0 10px 28px rgba(0, 0, 0, 0.45)' : undefined,
      }}
    />
  );
};
