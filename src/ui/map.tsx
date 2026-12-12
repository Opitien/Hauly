import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { c } from '../lib/theme';

// A drawn city map: no map SDK, no location. The route is one cubic curve; t (0 to 1) places the vehicle on it.
const P = [{ x: 70, y: 430 }, { x: 60, y: 250 }, { x: 300, y: 300 }, { x: 318, y: 96 }];
export function pointAt(t: number) {
  const u = 1 - t;
  const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return { x: P.reduce((a, p, i) => a + p.x * k[i], 0), y: P.reduce((a, p, i) => a + p.y * k[i], 0) };
}
const ROUTE = `M${P[0].x} ${P[0].y} C${P[1].x} ${P[1].y} ${P[2].x} ${P[2].y} ${P[3].x} ${P[3].y}`;

export function CityMap({ route = false, t = -1, dots = false }: { route?: boolean; t?: number; dots?: boolean }) {
  const m = t >= 0 ? pointAt(Math.min(1, t)) : null;
  return (
    <Svg width="100%" height="100%" viewBox="0 0 390 520" preserveAspectRatio="xMidYMid slice">
      <Rect width="390" height="520" fill="#ECE8DE" />
      <Path d="M-10 470 C80 440 150 500 240 470 S360 430 400 470 V530 H-10Z" fill="#D5E3E8" />
      <Rect x="232" y="150" width="96" height="70" rx="14" fill="#DDE6D2" />
      <Rect x="28" y="60" width="70" height="52" rx="12" fill="#DDE6D2" />
      <G stroke="#FFFFFF" strokeLinecap="round" fill="none">
        <Path d="M-10 130 H400 M-10 250 H400 M-10 372 H400" strokeWidth="16" />
        <Path d="M120 -10 V440 M214 -10 V450 M342 -10 V440" strokeWidth="16" />
        <Path d="M-10 40 L400 200 M-10 330 L180 530" strokeWidth="10" />
        <Path d="M40 -10 V420 M280 -10 V430 M-10 190 H400 M-10 312 H400 M-10 72 H400" strokeWidth="6" />
      </G>
      {dots && [[150, 210], [250, 330], [90, 300], [300, 120], [200, 100]].map(([x, y], i) => (
        <G key={i}><Circle cx={x} cy={y} r="11" fill={c.ink} /><Circle cx={x} cy={y} r="4" fill="#fff" /></G>
      ))}
      {route && <>
        <Path d={ROUTE} stroke="#fff" strokeWidth="11" strokeLinecap="round" fill="none" />
        <Path d={ROUTE} stroke={c.accent} strokeWidth="6" strokeLinecap="round" fill="none" />
        <Circle cx={P[0].x} cy={P[0].y} r="11" fill={c.ink} /><Circle cx={P[0].x} cy={P[0].y} r="4" fill="#fff" />
        <Path d={`M${P[3].x} ${P[3].y} m-13 -20 a13 13 0 1 1 26 0 c0 9 -13 20 -13 20 s-13 -11 -13 -20Z`} fill={c.accent} />
        <Circle cx={P[3].x} cy={P[3].y - 20} r="5" fill="#fff" />
      </>}
      {m && <G><Circle cx={m.x} cy={m.y} r="22" fill="rgba(20,17,15,0.12)" /><Circle cx={m.x} cy={m.y} r="14" fill={c.ink} stroke="#fff" strokeWidth="3" /><Rect x={m.x - 6} y={m.y - 4} width="8" height="7" rx="1.5" fill="#fff" /><Rect x={m.x + 2.5} y={m.y - 2} width="4.5" height="5" rx="1" fill={c.accent} /></G>}
    </Svg>
  );
}

/** Small side-view drawings of the four vehicle types. */
export function VehicleArt({ id, color = c.ink, size = 56 }: { id: string; color?: string; size?: number }) {
  const wheel = (x: number, r = 5) => <G key={x}><Circle cx={x} cy={31} r={r} fill={color} /><Circle cx={x} cy={31} r={r / 2.4} fill="#fff" /></G>;
  return (
    <Svg width={size} height={size * 0.68} viewBox="0 0 56 38">
      {id === 'bike' && <>
        <Rect x="6" y="8" width="15" height="13" rx="3" fill={c.accent} />
        <Path d="M12 26 H34 L41 14 H47" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Path d="M22 26 L28 17 H35" stroke={color} strokeWidth="3.4" strokeLinecap="round" fill="none" />
        {wheel(12, 6)}{wheel(44, 6)}
      </>}
      {id === 'van' && <>
        <Path d="M4 9 a3 3 0 0 1 3 -3 H36 L50 17 a3 3 0 0 1 2 3 V28 H4Z" fill={color} />
        <Path d="M37 9 L47 17 H37Z" fill="#fff" opacity="0.9" />
        <Rect x="8" y="12" width="22" height="3" rx="1.5" fill={c.accent} />
        {wheel(15)}{wheel(42)}
      </>}
      {id === 'pickup' && <>
        <Path d="M4 17 H26 V8 a2 2 0 0 1 2 -2 H38 L48 17 a4 4 0 0 1 4 4 V28 H4Z" fill={color} />
        <Path d="M30 9 H37 L44 17 H30Z" fill="#fff" opacity="0.9" />
        <Rect x="7" y="11" width="15" height="6" rx="1.5" fill={c.accent} />
        {wheel(14)}{wheel(42)}
      </>}
      {id === 'truck' && <>
        <Rect x="2" y="3" width="34" height="25" rx="3" fill={c.accent} />
        <Path d="M38 11 H46 L53 19 V28 H38Z" fill={color} />
        <Path d="M41 13 H45.5 L50 19 H41Z" fill="#fff" opacity="0.9" />
        <Rect x="2" y="25" width="51" height="3.5" fill={color} />
        {wheel(11)}{wheel(22)}{wheel(46)}
      </>}
    </Svg>
  );
}
