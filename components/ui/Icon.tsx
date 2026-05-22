import type { LucideIcon } from 'lucide-react-native';

interface IconProps {
  icon: LucideIcon;
  size: number;
  color: string;
  strokeWidth?: number;
}

type IconComponent = React.ComponentType<{
  size?: number;
  stroke?: string;
  strokeWidth?: number;
}>;

/** Ikona lucide z kolorem z theme. */
export function Icon({ icon, size, color, strokeWidth = 2 }: IconProps) {
  const Lucide = icon as IconComponent;
  return <Lucide size={size} stroke={color} strokeWidth={strokeWidth} />;
}
