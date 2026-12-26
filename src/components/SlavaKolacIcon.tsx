/**
 * Slavski Kolač (Feast Bread) Vector Icon
 *
 * Faithfully matches traditional Serbian Slava bread iconography:
 * - Rounded triple-dome crown (prominent central dome flanked by two side lobes)
 * - Center dome stems descend with rounded terminals
 * - Braided ribbon (pletenica) capsule with 5 diagonal forward slashes
 * - Loaf base with rounded lower corners
 * - Centered Orthodox Cross
 */
import React from 'react';
import Svg, { Line, Path, Rect } from 'react-native-svg';

export interface SlavaKolacIconProps {
  color: string;
  size?: number;
  strokeWidth?: number;
}

export const SlavaKolacIcon: React.FC<SlavaKolacIconProps> = ({
  color,
  size = 22,
  strokeWidth = 1.5,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Center bulbous dome arch with vertical legs extending downwards */}
    <Path
      d="M 7.3 9.7 V 6.6 C 7.3 4.2 9.4 2.8 12 2.8 C 14.6 2.8 16.7 4.2 16.7 6.6 V 9.7"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Left lobe */}
    <Path
      d="M 2.8 11.4 C 2.1 8.8 2.4 7.2 3.6 6.2 C 4.7 5.2 6.1 5.8 7.3 7.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    {/* Right lobe */}
    <Path
      d="M 21.2 11.4 C 21.9 8.8 21.6 7.2 20.4 6.2 C 19.3 5.2 17.9 5.8 16.7 7.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    {/* Braided ribbon (pletenica) capsule */}
    <Rect
      x="2.0"
      y="11.4"
      width="20.0"
      height="2.2"
      rx="1.1"
      stroke={color}
      strokeWidth={strokeWidth}
    />
    {/* Ribbon braided diagonal slashes (5 evenly spaced forward slashes) */}
    <Line x1="4.8" y1="13.0" x2="6.0" y2="12.0" stroke={color} strokeWidth={strokeWidth * 0.85} strokeLinecap="round" />
    <Line x1="8.1" y1="13.0" x2="9.3" y2="12.0" stroke={color} strokeWidth={strokeWidth * 0.85} strokeLinecap="round" />
    <Line x1="11.4" y1="13.0" x2="12.6" y2="12.0" stroke={color} strokeWidth={strokeWidth * 0.85} strokeLinecap="round" />
    <Line x1="14.7" y1="13.0" x2="15.9" y2="12.0" stroke={color} strokeWidth={strokeWidth * 0.85} strokeLinecap="round" />
    <Line x1="18.0" y1="13.0" x2="19.2" y2="12.0" stroke={color} strokeWidth={strokeWidth * 0.85} strokeLinecap="round" />
    {/* Bottom bread loaf base */}
    <Path
      d="M 3.2 13.6 V 18.6 C 3.2 19.8 4.2 20.8 5.6 20.8 H 18.4 C 19.8 20.8 20.8 19.8 20.8 18.6 V 13.6"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Orthodox Cross on the front of the bread */}
    <Line x1="12" y1="15.0" x2="12" y2="19.4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <Line x1="10.0" y1="16.6" x2="14.0" y2="16.6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </Svg>
);
