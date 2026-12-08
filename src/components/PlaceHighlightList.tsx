import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, View, type StyleProp, type ViewStyle } from 'react-native';
import { Icon } from '../ui/Icon';
import { shadow } from '../theme';

export interface PlaceHighlight {
  id: number;
  name: string;
  imageUrl: string;
}

const ACTIVE_SIZE = 116;
const INACTIVE_SIZE = 68;
const SLOT_WIDTH = 84;

/**
 * Dải ngang (tối đa 5) ảnh địa điểm đã chọn — bản mobile của PlaceHighlightList trên web: ảnh của
 * mục đang tới lượt phóng to lồi lên ở giữa, các mục còn lại thu nhỏ lại, đổi lượt mỗi `intervalMs`.
 */
export default function PlaceHighlightList({
  items,
  intervalMs = 3000,
  style,
}: {
  items: PlaceHighlight[];
  intervalMs?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [items.length]);

  useEffect(() => {
    if (items.length < 2) return;
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [items.length, intervalMs]);

  if (items.length === 0) return null;

  // Luôn xoay mảng sao cho ảnh đang "nổi" nằm đúng giữa dải, các ảnh còn lại trôi dần quanh nó.
  const mid = Math.floor(items.length / 2);
  const ordered = items.map((_, i) => items[(activeIndex - mid + i + items.length) % items.length]);

  return (
    <View
      style={[{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }, style]}
    >
      {ordered.map((item, index) => (
        <HighlightTile key={item.id} item={item} active={index === mid} />
      ))}
    </View>
  );
}

function HighlightTile({ item, active }: { item: PlaceHighlight; active: boolean }) {
  const size = useRef(new Animated.Value(active ? ACTIVE_SIZE : INACTIVE_SIZE)).current;
  const opacity = useRef(new Animated.Value(active ? 1 : 0.7)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(size, {
        toValue: active ? ACTIVE_SIZE : INACTIVE_SIZE,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
      Animated.timing(opacity, {
        toValue: active ? 1 : 0.7,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start();
  }, [active, size, opacity]);

  return (
    <View
      style={{
        width: SLOT_WIDTH,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: active ? 10 : 0,
      }}
    >
      <Animated.View
        style={[
          {
            width: size,
            height: size,
            borderRadius: 18,
            overflow: 'hidden',
            opacity,
            backgroundColor: 'rgba(255,255,255,0.15)',
          },
          active
            ? { borderWidth: 2, borderColor: '#FFFFFF', ...shadow.raised }
            : null,
        ]}
      >
        {item.imageUrl ? (
          <Image
            source={{ uri: item.imageUrl }}
            resizeMode="cover"
            style={{ width: '100%', height: '100%', transform: [{ scale: 1.25 }] }}
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Icon name="image" size={active ? 30 : 18} color="#FFFFFF" />
          </View>
        )}
      </Animated.View>
    </View>
  );
}
