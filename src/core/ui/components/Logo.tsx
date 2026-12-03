import Svg, { Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { usePalette } from '../theme';

/** Same geometry as the app icon (assets/brand/generate_icons.py), in a 100x100 box. */
const TOES: [number, number, number, number, number][] = [
  [23, 43, 7.5, 9.5, -25],
  [39, 27.5, 8, 10.5, -8],
  [61, 27.5, 8, 10.5, 8],
  [77, 43, 7.5, 9.5, 25],
];
const HEART = 'M50 87 C34 76 27 67 29 58.5 C31.5 50.5 42 48.5 50 56.5 C58 48.5 68.5 50.5 71 58.5 C73 67 66 76 50 87 Z';

export interface LogoProps {
  size?: number;
  /** `tile` is the app icon (rounded teal square); `mark` is the paw alone. */
  variant?: 'tile' | 'mark';
  /** Name read by screen readers; leave out when the logo sits next to the word PawCare. */
  accessibilityLabel?: string;
}

export function Logo({ size = 48, variant = 'tile', accessibilityLabel }: LogoProps) {
  const p = usePalette();
  const tile = variant === 'tile';
  // Same placement as the icon: the paw fills ~78% of the tile.
  const scale = tile ? 0.78 : 1;
  const offset = 50 - 50 * scale;
  const label = accessibilityLabel ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel } : { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" {...label}>
      {tile ? (
        <>
          <Defs>
            <LinearGradient id="pawcareTile" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor="#14897F" />
              <Stop offset="1" stopColor="#0B5A54" />
            </LinearGradient>
          </Defs>
          <Rect width={100} height={100} rx={23} fill="url(#pawcareTile)" />
        </>
      ) : null}
      {TOES.map(([cx, cy, rx, ry, r]) => (
        <Ellipse
          key={cx}
          cx={offset + cx * scale}
          cy={offset - 2 + cy * scale}
          rx={rx * scale}
          ry={ry * scale}
          rotation={r}
          origin={`${offset + cx * scale}, ${offset - 2 + cy * scale}`}
          fill={tile ? '#FFFFFF' : p.primary}
        />
      ))}
      <Path d={HEART} transform={`translate(${offset} ${offset - 2}) scale(${scale})`} fill={p.accent} />
    </Svg>
  );
}
