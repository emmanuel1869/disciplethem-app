import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'home' | 'search' | 'bookmark' | 'person' | 'church' | 'star' | 'chevronRight' | 'back'
  | 'play' | 'doc' | 'book' | 'video' | 'toolkit' | 'bag' | 'lock' | 'check' | 'plus'
  | 'bell' | 'print' | 'mail' | 'save' | 'copy' | 'gift' | 'users' | 'heart' | 'calendar';

type Props = { name: IconName; size?: number; color?: string; strokeWidth?: number };

export function Icon({ name, size = 24, color = '#1F4D5C', strokeWidth = 2.2 }: Props) {
  const p = { stroke: color, strokeWidth, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const shapes = (() => {
    switch (name) {
      case 'home': return <Path {...p} d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />;
      case 'search': return <><Circle {...p} cx={11} cy={11} r={7} /><Path {...p} d="M20 20l-4-4" /></>;
      case 'bookmark': return <Path {...p} d="M6 3h12v18l-6-4-6 4z" />;
      case 'person': return <><Circle {...p} cx={12} cy={8} r={4} /><Path {...p} d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>;
      case 'church': return <><Path {...p} d="M12 2v5M10 4h4M5 21V11l7-4 7 4v10z" /><Path {...p} d="M10 21v-5h4v5" /></>;
      case 'star': return <Path {...p} d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />;
      case 'chevronRight': return <Path {...p} d="M9 5l7 7-7 7" />;
      case 'back': return <Path {...p} d="M15 5l-7 7 7 7" />;
      case 'play': return <Path {...p} fill={color} d="M8 5l11 7-11 7z" />;
      case 'doc': return <><Path {...p} d="M6 3h9l4 4v14H6z" /><Path {...p} d="M9 12h7M9 16h7" /></>;
      case 'book': return <><Path {...p} d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><Path {...p} d="M4 21V5" /></>;
      case 'video': return <><Rect {...p} x={3} y={5} width={18} height={14} rx={3} /><Path {...p} fill={color} d="M10 9l5 3-5 3z" /></>;
      case 'toolkit': return <><Rect {...p} x={3} y={7} width={18} height={13} rx={2} /><Path {...p} d="M9 7V4h6v3" /></>;
      case 'bag': return <><Path {...p} d="M5 8h14l-1 13H6z" /><Path {...p} d="M9 8V6a3 3 0 0 1 6 0v2" /></>;
      case 'lock': return <><Rect {...p} x={5} y={11} width={14} height={10} rx={2} /><Path {...p} d="M8 11V8a4 4 0 0 1 8 0v3" /></>;
      case 'check': return <Path {...p} d="M5 12l5 5 9-10" />;
      case 'plus': return <Path {...p} d="M12 5v14M5 12h14" />;
      case 'bell': return <><Path {...p} d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" /><Path {...p} d="M10 21h4" /></>;
      case 'print': return <><Path {...p} d="M7 9V3h10v6" /><Rect {...p} x={3} y={9} width={18} height={8} rx={2} /><Path {...p} d="M7 14h10v7H7z" /></>;
      case 'mail': return <><Rect {...p} x={3} y={5} width={18} height={14} rx={2} /><Path {...p} d="M3 7l9 6 9-6" /></>;
      case 'save': return <><Path {...p} d="M12 3v12" /><Path {...p} d="M7 10l5 5 5-5" /><Path {...p} d="M4 20h16" /></>;
      case 'copy': return <><Rect {...p} x={8} y={8} width={12} height={12} rx={2} /><Path {...p} d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></>;
      case 'gift': return <><Rect {...p} x={3} y={8} width={18} height={5} rx={1} /><Path {...p} d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1" /></>;
      case 'users': return <><Circle {...p} cx={9} cy={8} r={3.5} /><Path {...p} d="M2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5" /><Path {...p} d="M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.4 2.2 4 5" /></>;
      case 'heart': return <Path {...p} d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />;
      case 'calendar': return <><Rect {...p} x={3} y={5} width={18} height={16} rx={2} /><Path {...p} d="M3 10h18M8 3v4M16 3v4" /></>;
    }
  })();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {shapes}
    </Svg>
  );
}
