import React from 'react';
import Svg, { Line } from 'react-native-svg';

export interface OrthodoxCrossIconProps {
  color: string;
  width?: number;
  height?: number;
  size?: number;
}

/**
 * Standard Serbian/Orthodox 3-bar Cross Emblem
 * Matches the canonical cross in CathedralTopBar.
 */
export const OrthodoxCrossIcon: React.FC<OrthodoxCrossIconProps> = ({
  color,
  width,
  height,
  size,
}) => {
  const actualHeight = height ?? (size ? size : 22);
  const actualWidth = width ?? (size ? Math.round(size * (18 / 22)) : 18);

  return (
    <Svg width={actualWidth} height={actualHeight} viewBox="0 0 18 22" fill="none">
      <Line x1="9" y1="1.5" x2="9" y2="20.5" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
      <Line x1="5.5" y1="4.5" x2="12.5" y2="4.5" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <Line x1="2.5" y1="9" x2="15.5" y2="9" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
      <Line x1="5" y1="14.2" x2="13" y2="16.8" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
};
