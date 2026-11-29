import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from './Icon';
import { Text } from './Typography';
import { hapticSuccess } from './haptic';

/**
 * Khung xương lấp lánh (đồng bộ hiệu ứng `.shimmer` của Web).
 * Chạy hoàn toàn trên native driver (60fps) bằng LinearGradient trượt ngang.
 */
export function ShimmerBox({
  width = '100%',
  height,
  borderRadius = 12,
  style,
}: {
  width?: number | `${number}%`;
  height: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const [boxWidth, setBoxWidth] = useState(240);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 1350,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-boxWidth, boxWidth],
  });

  const onLayout = (event: LayoutChangeEvent) => {
    const w = event.nativeEvent.layout.width;
    if (w > 0) setBoxWidth(w);
  };

  return (
    <View
      onLayout={onLayout}
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: '#E3EEF0',
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFillObject, { width: boxWidth, transform: [{ translateX }] }]}
      >
        <LinearGradient
          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.62)', 'rgba(255,255,255,0)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFillObject}
        />
      </Animated.View>
    </View>
  );
}

/** Khung xương cho thẻ địa điểm (Khám phá / Yêu thích / Trang chủ) */
export function PlaceCardSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <View className="overflow-hidden rounded-[22px] border border-[#E3E9E9] bg-white">
      <ShimmerBox height={compact ? 130 : 180} borderRadius={0} />
      <View className={compact ? 'gap-2 p-3' : 'gap-2.5 p-4'}>
        <ShimmerBox width="35%" height={11} borderRadius={6} />
        <ShimmerBox width="82%" height={17} borderRadius={8} />
        {!compact ? <ShimmerBox width="64%" height={13} borderRadius={6} /> : null}
        <View className="mt-1 flex-row items-center justify-between border-t border-[#EDF1EE] pt-3">
          <ShimmerBox width={88} height={14} borderRadius={7} />
          <ShimmerBox width={68} height={14} borderRadius={7} />
        </View>
      </View>
    </View>
  );
}

/** Khung xương cho màn hình Chi tiết địa điểm */
export function PlaceDetailSkeleton() {
  return (
    <View className="gap-4 pb-8">
      <ShimmerBox height={270} borderRadius={0} />
      <View className="gap-3 px-4">
        <ShimmerBox width="30%" height={12} borderRadius={6} />
        <ShimmerBox width="80%" height={24} borderRadius={10} />
        <ShimmerBox width="60%" height={14} borderRadius={7} />
        <View className="mt-2 flex-row flex-wrap justify-between gap-y-3">
          <ShimmerBox width="48%" height={92} borderRadius={16} />
          <ShimmerBox width="48%" height={92} borderRadius={16} />
          <ShimmerBox width="48%" height={92} borderRadius={16} />
          <ShimmerBox width="48%" height={92} borderRadius={16} />
        </View>
        <ShimmerBox height={120} borderRadius={18} />
      </View>
    </View>
  );
}

/**
 * Hiệu ứng hiện mượt từ dưới lên (đồng bộ `.page-enter` của Web, hỗ trợ `delay` xếp tầng).
 */
export function FadeInView({
  children,
  delay = 0,
  offset = 12,
  duration = 280,
  style,
}: {
  children: ReactNode;
  delay?: number;
  offset?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(offset)).current;

  useEffect(() => {
    const anim = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [delay, duration, opacity, translateY]);

  return (
    <Animated.View style={[{ opacity, transform: [{ translateY }] }, style]}>
      {children}
    </Animated.View>
  );
}

/**
 * Nút / thẻ có hiệu ứng nhấn nhún lò xo mượt (spring scale 0.97).
 */
export function ScalePressable({
  children,
  scaleTo = 0.97,
  style,
  className,
  onPressIn,
  onPressOut,
  disabled,
  ...rest
}: PressableProps & {
  scaleTo?: number;
  style?: StyleProp<ViewStyle>;
  className?: string;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue: number) => {
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 36,
      bounciness: 6,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        {...rest}
        disabled={disabled}
        className={className}
        style={style}
        onPressIn={(event) => {
          if (!disabled) animateTo(scaleTo);
          onPressIn?.(event);
        }}
        onPressOut={(event) => {
          animateTo(1);
          onPressOut?.(event);
        }}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

/**
 * Thanh tiến độ chạy mượt cho slide quảng cáo đối tác (đồng bộ `@keyframes slideProgress` của Web).
 */
export function SlideProgressBar({
  durationMs,
  activeKey,
  paused,
}: {
  durationMs: number;
  activeKey: string | number;
  paused: boolean;
}) {
  const progress = useRef(new Animated.Value(0)).current;
  const [barWidth, setBarWidth] = useState(300);

  useEffect(() => {
    progress.setValue(0);
    if (paused) return;
    const anim = Animated.timing(progress, {
      toValue: 1,
      duration: durationMs,
      easing: Easing.linear,
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [activeKey, durationMs, paused, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-barWidth, 0],
  });

  return (
    <View
      onLayout={(e) => {
        const w = e.nativeEvent.layout.width;
        if (w > 0) setBarWidth(w);
      }}
      style={{
        height: 3,
        width: '100%',
        backgroundColor: 'rgba(255,255,255,0.22)',
        overflow: 'hidden',
      }}
    >
      <Animated.View
        style={{
          height: '100%',
          width: '100%',
          backgroundColor: '#FFFFFF',
          transform: [{ translateX }],
        }}
      />
    </View>
  );
}

/**
 * Vòng sáng nhịp thở (pulse) dùng cho màn hình AI đang tạo gợi ý.
 */
export function PulseRing({ size = 180, color = '#0891B2' }: { size?: number; color?: string }) {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.68, 1.15] });
  const opacity = pulse.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0.35, 0.18, 0] });

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        opacity,
        transform: [{ scale }],
      }}
    />
  );
}

/**
 * Vệt sáng lướt ngang định kỳ trên nút CTA chính (đồng bộ `.btn-shine` của Web).
 * Đặt bên trong nút có `overflow: 'hidden'`.
 */
export function ShineSweep({ intervalMs = 3200 }: { intervalMs?: number }) {
  const [width, setWidth] = useState(220);
  const pos = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(intervalMs),
        Animated.timing(pos, {
          toValue: 1,
          duration: 680,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(pos, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [intervalMs, pos]);

  const translateX = pos.interpolate({
    inputRange: [0, 1],
    outputRange: [-width * 0.7, width * 1.2],
  });

  return (
    <View
      pointerEvents="none"
      onLayout={(e) => {
        const w = e.nativeEvent.layout.width;
        if (w > 0) setWidth(w);
      }}
      style={StyleSheet.absoluteFillObject}
    >
      <Animated.View
        style={{
          position: 'absolute',
          top: -10,
          bottom: -10,
          width: 64,
          transform: [{ translateX }, { skewX: '-20deg' }],
        }}
      >
        <LinearGradient
          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.42)', 'rgba(255,255,255,0)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFillObject}
        />
      </Animated.View>
    </View>
  );
}

/**
 * Thanh tiến độ chạy mượt khi phần trăm thay đổi (dùng cho Lịch trình ngày & Bản đồ chuyến đi).
 */
export function AnimatedProgressBar({
  percent,
  color = '#12B886',
  trackColor = '#E3E8EF',
  height = 8,
}: {
  percent: number;
  color?: string;
  trackColor?: string;
  height?: number;
}) {
  const [barWidth, setBarWidth] = useState(0);
  const clamped = Math.max(0, Math.min(100, percent));
  const anim = useRef(new Animated.Value(clamped)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: clamped,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [anim, clamped]);

  const translateX = anim.interpolate({
    inputRange: [0, 100],
    outputRange: [-barWidth, 0],
  });

  return (
    <View
      onLayout={(e) => {
        const w = e.nativeEvent.layout.width;
        if (w > 0) setBarWidth(w);
      }}
      style={{
        height,
        borderRadius: height / 2,
        backgroundColor: trackColor,
        overflow: 'hidden',
      }}
    >
      {barWidth > 0 ? (
        <Animated.View
          style={{
            width: barWidth,
            height: '100%',
            borderRadius: height / 2,
            backgroundColor: color,
            transform: [{ translateX }],
          }}
        />
      ) : null}
    </View>
  );
}

/** Khung xương gọn cho thẻ danh sách (Chuyến đi, Thông báo, Lịch trình) */
export function ListCardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <View className="gap-3">
      {Array.from({ length: count }, (_, idx) => (
        <View key={idx} className="gap-2.5 rounded-3xl border border-[#E5ECEF] bg-white p-4">
          <View className="flex-row items-center gap-3">
            <ShimmerBox width={42} height={42} borderRadius={14} />
            <View className="flex-1 gap-2">
              <ShimmerBox width="65%" height={15} borderRadius={7} />
              <ShimmerBox width="42%" height={12} borderRadius={6} />
            </View>
          </View>
          <ShimmerBox width="92%" height={12} borderRadius={6} />
        </View>
      ))}
    </View>
  );
}

/**
 * Ảnh nền banner du lịch có hiệu ứng Crossfade + Ken Burns phóng chậm mượt (1.0 → 1.07).
 */
export function KenBurnsImage({
  uri,
  durationMs = 3200,
  paused = false,
}: {
  uri: string;
  durationMs?: number;
  paused?: boolean;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    opacity.setValue(0.25);
    scale.setValue(1);
    const fade = Animated.timing(opacity, {
      toValue: 1,
      duration: 360,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    const zoom = Animated.timing(scale, {
      toValue: 1.07,
      duration: durationMs,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    });
    const anim = paused ? fade : Animated.parallel([fade, zoom]);
    anim.start();
    return () => anim.stop();
  }, [uri, durationMs, paused, opacity, scale]);

  return (
    <Animated.Image
      source={{ uri }}
      resizeMode="cover"
      style={[
        StyleSheet.absoluteFillObject,
        { width: '100%', height: '100%', opacity, transform: [{ scale }] },
      ]}
    />
  );
}

const CONFETTI_SPECS = [
  { dx: -110, dy: -165, color: '#0891B2', size: 9, rot: '-45deg' },
  { dx: -75, dy: -200, color: '#F59E0B', size: 8, rot: '35deg' },
  { dx: -35, dy: -180, color: '#10B981', size: 10, rot: '-20deg' },
  { dx: 10, dy: -210, color: '#EC4899', size: 8, rot: '60deg' },
  { dx: 52, dy: -185, color: '#3B82F6', size: 9, rot: '-55deg' },
  { dx: 95, dy: -160, color: '#F97316', size: 10, rot: '40deg' },
  { dx: -130, dy: -105, color: '#8B5CF6', size: 8, rot: '75deg' },
  { dx: 125, dy: -115, color: '#14B8A6', size: 9, rot: '-70deg' },
  { dx: -60, dy: -130, color: '#EF4444', size: 7, rot: '25deg' },
  { dx: 65, dy: -135, color: '#EAB308', size: 8, rot: '-30deg' },
  { dx: -15, dy: -145, color: '#06B6D4', size: 7, rot: '50deg' },
  { dx: 30, dy: -150, color: '#22C55E', size: 8, rot: '-40deg' },
];

/**
 * Hiệu ứng pháo giấy / lấp lánh chúc mừng nhẹ (1.35s, không chặn thao tác) khi hoàn thành ngày
 * hoặc AI tạo xong lịch trình.
 */
export function CelebrationBurst({ active }: { active: boolean }) {
  const progress = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return;
    // Rung nhịp đôi chúc mừng đồng bộ với pháo giấy
    hapticSuccess();
    setVisible(true);
    progress.setValue(0);
    const anim = Animated.timing(progress, {
      toValue: 1,
      duration: 1350,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    anim.start(({ finished }) => {
      if (finished) setVisible(false);
    });
    return () => anim.stop();
  }, [active, progress]);

  if (!visible) return null;

  return (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFillObject,
        { alignItems: 'center', justifyContent: 'center', zIndex: 999 },
      ]}
    >
      {CONFETTI_SPECS.map((p, idx) => {
        const translateX = progress.interpolate({ inputRange: [0, 1], outputRange: [0, p.dx] });
        const translateY = progress.interpolate({
          inputRange: [0, 0.55, 1],
          outputRange: [40, p.dy, p.dy + 95],
        });
        const opacity = progress.interpolate({
          inputRange: [0, 0.15, 0.75, 1],
          outputRange: [0, 1, 1, 0],
        });
        const scale = progress.interpolate({
          inputRange: [0, 0.25, 1],
          outputRange: [0.3, 1.15, 0.6],
        });
        return (
          <Animated.View
            key={idx}
            style={{
              position: 'absolute',
              width: p.size,
              height: p.size * 1.4,
              borderRadius: 3,
              backgroundColor: p.color,
              opacity,
              transform: [{ translateX }, { translateY }, { scale }, { rotate: p.rot }],
            }}
          />
        );
      })}
    </View>
  );
}

/**
 * Nút nổi "Lên đầu trang" hiện mượt khi cuộn danh sách dài (đồng bộ với Web).
 */
export function ScrollTopFab({ visible, onPress }: { visible: boolean; onPress: () => void }) {
  const anim = useRef(new Animated.Value(visible ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: visible ? 1 : 0,
      useNativeDriver: true,
      speed: 24,
      bounciness: 6,
    }).start();
  }, [visible, anim]);

  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] });
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] });

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={{
        position: 'absolute',
        right: 16,
        bottom: 20,
        opacity: anim,
        transform: [{ translateY }, { scale }],
      }}
    >
      <ScalePressable
        scaleTo={0.9}
        onPress={onPress}
        accessibilityLabel="Lên đầu trang"
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: '#0E7490',
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 6,
          shadowColor: '#0F2A3B',
          shadowOpacity: 0.22,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
        }}
      >
        <Icon name="keyboard-arrow-up" size={26} color="#FFFFFF" />
      </ScalePressable>
    </Animated.View>
  );
}

/**
 * Hiệu ứng đếm số tăng dần mượt (ease-out) cho chỉ số thống kê du lịch (vd. 34 tỉnh thành, 120+ điểm đến).
 */
export function AnimatedCounter({
  value,
  suffix = '',
  duration = 750,
  className,
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value <= 0) {
      setDisplay(0);
      return;
    }
    const start = Date.now();
    let frameId = 0;
    const tick = () => {
      const t = Math.min(1, (Date.now() - start) / duration);
      // Công thức ease-out cubic: chạy nhanh lúc đầu và chậm dần khi chạm đích
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, duration]);

  return (
    <Text className={className}>
      {display}
      {suffix}
    </Text>
  );
}
