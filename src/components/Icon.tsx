import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue } from 'react-native';

type Names = Extract<SymbolViewProps['name'], object>;
type IconName = { ios: string; android: string };

const icons = {
  search: { ios: 'magnifyingglass', android: 'search' },
  close: { ios: 'xmark.circle.fill', android: 'cancel' },
  heart: { ios: 'heart', android: 'favorite_border' },
  heartFill: { ios: 'heart.fill', android: 'favorite' },
  check: { ios: 'checkmark.circle.fill', android: 'check_circle' },
  checkEmpty: { ios: 'checkmark.circle', android: 'check_circle' },
  directions: { ios: 'arrow.triangle.turn.up.right.diamond.fill', android: 'directions' },
  share: { ios: 'square.and.arrow.up', android: 'ios_share' },
  pin: { ios: 'mappin.and.ellipse', android: 'location_on' },
  clock: { ios: 'clock', android: 'schedule' },
  chevron: { ios: 'chevron.right', android: 'chevron_right' },
  down: { ios: 'chevron.down', android: 'expand_more' },
  up: { ios: 'chevron.up', android: 'expand_less' },
  explore: { ios: 'safari.fill', android: 'explore' },
  photo: { ios: 'photo', android: 'image' },
} satisfies Record<string, IconName>;

type Props = { name: keyof typeof icons | IconName; size?: number; color: ColorValue };

/** Apple's own icons on iPhone, Google's Material icons elsewhere. */
export function Icon({ name, size = 20, color }: Props) {
  const { ios, android } = typeof name === 'string' ? icons[name] : name;
  return (
    <SymbolView
      name={{ ios, android, web: android } as Names}
      size={size}
      tintColor={color}
      style={{ width: size, height: size }}
    />
  );
}
