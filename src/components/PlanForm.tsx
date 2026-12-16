import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Animated, Pressable, View } from 'react-native';
import { Text, TextInput } from '../ui/Typography';
import type { ReferenceItem } from '../api/types';
import type { DiningStyle, TripRecommendationOptions, TripTransport } from '../api/tripFlowApi';
import { PACE_OPTIONS, type PaceId } from '../data/planTrip';
import { colors, shadow } from '../theme';
import { Button } from '../ui/Button';
import { Chip, Sheet } from '../ui/Bits';
import { hapticLight } from '../ui/haptic';
import { Icon, type IconName } from '../ui/Icon';
import { ScalePressable } from '../ui/Motion';
import { fold, formatNumber } from '../utils/format';

/** Khối có icon + tiêu đề (giống SectionCard của web) */
export function SectionCard({
  icon,
  title,
  subtitle,
  right,
  children,
}: {
  icon: IconName;
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <View style={shadow.card} className="mb-3.5 rounded-[20px] bg-white p-4">
      <View className="mb-3 flex-row items-center">
        <View className="h-9 w-9 items-center justify-center rounded-xl bg-[#ECFEFF]">
          <Icon name={icon} size={19} color={colors.primary} />
        </View>
        <View className="ml-2.5 min-w-0 flex-1">
          <Text className="text-[14px] font-extrabold text-[#13364A]">{title}</Text>
          {subtitle ? <Text className="text-[11.5px] text-[#72818C]">{subtitle}</Text> : null}
        </View>
        {right}
      </View>
      {children}
    </View>
  );
}

export function Stepper({
  value,
  onChange,
  min,
  max,
  label,
  suffix,
}: {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  label: string;
  suffix?: string;
}) {
  const numScale = useRef(new Animated.Value(1)).current;
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    numScale.setValue(1.14);
    Animated.spring(numScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 28,
      bounciness: 8,
    }).start();
  }, [value, numScale]);

  return (
    <View className="flex-row items-center gap-3">
      <ScalePressable
        scaleTo={0.88}
        onPress={() => {
          hapticLight();
          onChange(Math.max(min, value - 1));
        }}
        disabled={value <= min}
        accessibilityLabel={`Giảm ${label}`}
        style={{ opacity: value <= min ? 0.4 : 1 }}
        className="h-9 w-9 items-center justify-center rounded-full bg-[#ECFEFF]"
      >
        <Icon name="remove" size={19} color={colors.primaryStrong} />
      </ScalePressable>
      <Animated.View style={{ transform: [{ scale: numScale }] }}>
        <Text className="min-w-[56px] text-center text-[16px] font-extrabold text-[#13364A]">
          {value}
          {suffix ? ` ${suffix}` : ''}
        </Text>
      </Animated.View>
      <ScalePressable
        scaleTo={0.88}
        onPress={() => {
          hapticLight();
          onChange(Math.min(max, value + 1));
        }}
        disabled={value >= max}
        accessibilityLabel={`Tăng ${label}`}
        style={{ opacity: value >= max ? 0.4 : 1 }}
        className="h-9 w-9 items-center justify-center rounded-full bg-[#0E7490]"
      >
        <Icon name="add" size={19} color="#FFFFFF" />
      </ScalePressable>
    </View>
  );
}

/** Ô bấm mở danh sách lựa chọn */
export function SelectBox({
  icon,
  value,
  placeholder,
  onPress,
  disabled,
}: {
  icon: IconName;
  value: string | null;
  placeholder: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <ScalePressable
      scaleTo={0.985}
      onPress={onPress}
      disabled={disabled}
      style={{ opacity: disabled ? 0.55 : 1 }}
      className="h-12 flex-row items-center rounded-2xl border border-[#E3E7F0] bg-[#F3FBFC] px-3.5"
    >
      <Icon name={icon} size={19} color={colors.primary} />
      <Text numberOfLines={1} className={`ml-2 flex-1 text-[14px] font-bold ${value ? 'text-[#13364A]' : 'text-[#93A7B1]'}`}>
        {value ?? placeholder}
      </Text>
      <Icon name="expand-more" size={21} color={colors.muted} />
    </ScalePressable>
  );
}

/** Chọn tỉnh/thành từ danh mục của hệ thống, có ô tìm không dấu */
export function ProvinceSheet({
  visible,
  provinces,
  selected,
  onClose,
  onSelect,
  multiple = false,
}: {
  visible: boolean;
  provinces: ReferenceItem[];
  selected: string | string[] | null;
  multiple?: boolean;
  onClose: () => void;
  onSelect: (item: ReferenceItem) => void;
}) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const term = fold(query);
    return term ? provinces.filter((item) => fold(item.name).includes(term)) : provinces;
  }, [provinces, query]);
  return (
    <Sheet visible={visible} onClose={onClose} title="Chọn điểm đến"
      footer={multiple ? <Button title="Xong" onPress={() => { setQuery(''); onClose(); }} /> : undefined}>
      <View className="mb-3 flex-row items-center rounded-2xl border border-[#E3E7F0] bg-[#F3FBFC] px-3">
        <Icon name="search" size={19} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm tỉnh/thành"
          placeholderTextColor="#93A7B1"
          style={{ flex: 1, height: 44, marginLeft: 8, fontSize: 14, color: colors.ink }}
        />
      </View>
      {filtered.map((item) => {
        const active = Array.isArray(selected) ? selected.includes(item.code) : item.name === selected;
        return (
          <ScalePressable
            key={item.code}
            scaleTo={0.98}
            accessibilityRole={multiple ? 'checkbox' : 'button'}
            accessibilityState={{ checked: multiple ? active : undefined }}
            onPress={() => {
              onSelect(item);
              if (!multiple) {
                setQuery('');
                onClose();
              }
            }}
            className={`flex-row items-center gap-2 rounded-xl px-3 py-3 ${active ? 'bg-[#ECFEFF]' : ''}`}
          >
            <Icon name="location-on" size={18} color={active ? colors.primary : '#9AB2BC'} />
            <Text className={`flex-1 text-[14px] ${active ? 'font-extrabold text-[#0E7490]' : 'font-semibold text-[#13364A]'}`}>
              {item.name}
            </Text>
            {active ? <Icon name="check" size={18} color={colors.primary} /> : null}
          </ScalePressable>
        );
      })}
      {filtered.length === 0 ? (
        <Text className="py-6 text-center text-[12.5px] text-[#72818C]">Không có tỉnh/thành phù hợp.</Text>
      ) : null}
    </Sheet>
  );
}

export const MAX_BUDGET = 1_000_000_000;

function toggleChoice<T>(values: T[], choice: T): T[] {
  return values.includes(choice) ? values.filter((value) => value !== choice) : [...values, choice];
}

const diningChoices: { code: DiningStyle; name: string }[] = [
  { code: 'VEGETARIAN', name: 'Ăn chay' },
  { code: 'LOCAL', name: 'Ẩm thực địa phương' },
  { code: 'INTERNATIONAL', name: 'Ẩm thực quốc tế' },
  { code: 'SEAFOOD', name: 'Hải sản' },
  { code: 'BUFFET', name: 'Buffet' },
  { code: 'FAST_FOOD', name: 'Đồ ăn nhanh' },
  { code: 'PASTRIES', name: 'Bánh ngọt' },
];
export function ChoiceChips<T extends string>({ items, selected, onSelect }: {
  items: { code: T; name: string }[];
  selected: T[];
  onSelect: (code: T) => void;
}) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {items.map(({ code, name }) => (
        <Chip key={code} label={name} selected={selected.includes(code)} onPress={() => onSelect(code)} />
      ))}
    </View>
  );
}

/** Nhập ngân sách tổng (chỉ chữ số, tối đa 1 tỷ) + các mức gợi ý nhanh */
export function BudgetInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const amount = Number(value) || 0;
  return (
    <View>
      <View className="h-12 flex-row items-center rounded-2xl border border-[#E3E7F0] bg-[#F3FBFC] px-3.5">
        <TextInput
          value={value ? formatNumber(amount) : ''}
          onChangeText={(text) => {
            const digits = text.replace(/\D/g, '');
            onChange(digits === '' ? '' : String(Math.min(MAX_BUDGET, Number(digits))));
          }}
          keyboardType="number-pad"
          placeholder="Nhập ngân sách"
          placeholderTextColor="#93A7B1"
          style={{ flex: 1, fontSize: 16, fontWeight: '800', color: colors.ink }}
        />
        <Text className="text-[12px] font-bold text-[#72818C]">VND</Text>
      </View>
      <View className="mt-2.5 flex-row flex-wrap gap-2">
        {[3_000_000, 5_000_000, 10_000_000, 20_000_000, 50_000_000].map((preset) => (
          <Pressable
            key={preset}
            onPress={() => onChange(String(preset))}
            className={`rounded-full px-3 py-1.5 ${amount === preset ? 'bg-[#0891B2]' : 'bg-[#ECFEFF]'}`}
          >
            <Text className={`text-[11.5px] font-bold ${amount === preset ? 'text-white' : 'text-[#0E7490]'}`}>
              {preset / 1_000_000} triệu
            </Text>
          </Pressable>
        ))}
      </View>
      <Text className="mt-1.5 text-[11px] text-[#8193A0]">Tổng ngân sách cho cả chuyến đi · tối đa 1 tỷ</Text>
    </View>
  );
}

export function PacePicker({ value, onChange }: { value: PaceId; onChange: (value: PaceId) => void }) {
  return (
    <View className="gap-2">
      {PACE_OPTIONS.map((item) => {
        const active = item.id === value;
        return (
          <Pressable
            key={item.id}
            onPress={() => onChange(item.id)}
            style={{ borderColor: active ? colors.primary : colors.line, backgroundColor: active ? colors.primarySoft : '#FFFFFF' }}
            className="flex-row items-start gap-3 rounded-2xl border p-3"
          >
            <Icon name={active ? 'radio-button-checked' : 'radio-button-unchecked'} size={20} color={active ? colors.primary : '#A5B6BE'} />
            <View className="min-w-0 flex-1">
              <View className="flex-row flex-wrap items-center gap-x-2">
                <Text className="text-[14px] font-extrabold text-[#13364A]">{item.label}</Text>
                <Text className="text-[11.5px] font-bold text-[#0891B2]">{item.perDay}</Text>
              </View>
              <Text className="mt-0.5 text-[12px] leading-[18px] text-[#72818C]">{item.description}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const TRANSPORT_OPTIONS: { id: TripTransport; label: string; icon: IconName }[] = [
  { id: 'car', label: 'Ô tô', icon: 'directions-car' },
  { id: 'motorbike', label: 'Xe máy', icon: 'two-wheeler' },
  { id: 'walk', label: 'Đi bộ', icon: 'directions-walk' },
];

const PRIORITY_OPTIONS: { id: TripRecommendationOptions['priority']; label: string }[] = [
  { id: 'DEFAULT', label: 'Mặc định' },
  { id: 'PLACE', label: 'Ưu tiên độ phù hợp của địa điểm' },
  { id: 'BUDGET', label: 'Ưu tiên chi phí phù hợp ngân sách' },
];

/** Chọn nhiều tỉnh/thành dạng chip + nút mở ProvinceSheet (giống Web) */
export function MultiProvincePicker({
  provinces,
  selectedCodes,
  disabled,
  placeholder,
  onRemove,
  onAddPress,
}: {
  provinces: ReferenceItem[];
  selectedCodes: string[];
  disabled?: boolean;
  placeholder: string;
  onRemove: (code: string) => void;
  onAddPress: () => void;
}) {
  const selectedItems = selectedCodes.flatMap((code) => provinces.filter((item) => item.code === code));
  return (
    <View>
      {selectedItems.length > 0 ? (
        <View className="mb-2.5 flex-row flex-wrap gap-2">
          {selectedItems.map((item) => (
            <View
              key={item.code}
              className="flex-row items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#ECFEFF] px-3 py-1.5"
            >
              <Icon name="location-on" size={14} color={colors.primaryStrong} />
              <Text className="text-[12.5px] font-bold text-[#0E7490]">{item.name}</Text>
              {!disabled ? (
                <Pressable
                  onPress={() => onRemove(item.code)}
                  hitSlop={6}
                  accessibilityLabel={`Bỏ ${item.name}`}
                >
                  <Icon name="close" size={14} color={colors.primaryStrong} />
                </Pressable>
              ) : null}
            </View>
          ))}
        </View>
      ) : null}
      <SelectBox
        icon="add-location-alt"
        value={null}
        placeholder={selectedItems.length > 0 ? 'Thêm tỉnh/thành' : placeholder}
        disabled={disabled || provinces.length === 0}
        onPress={onAddPress}
      />
    </View>
  );
}

/** Khối tùy chọn gợi ý: Phương tiện, Ăn uống, Nghỉ ngơi, Ưu tiên gợi ý (giống Web) */
export function RecommendationOptionsSections({
  transports,
  onChangeTransports,
  dining,
  onChangeDining,
  diningSubtitle,
  lodgingTypes,
  lodgingCodes,
  onChangeLodgingCodes,
  priority,
  onChangePriority,
}: {
  transports: TripTransport[];
  onChangeTransports: (next: TripTransport[]) => void;
  dining: DiningStyle[];
  onChangeDining: (next: DiningStyle[]) => void;
  diningSubtitle: string;
  lodgingTypes: ReferenceItem[];
  lodgingCodes: string[];
  onChangeLodgingCodes: (next: string[]) => void;
  priority: TripRecommendationOptions['priority'];
  onChangePriority: (next: TripRecommendationOptions['priority']) => void;
}) {
  const toggleTransport = (id: TripTransport) => {
    const next = transports.includes(id)
      ? transports.filter((item) => item !== id)
      : [...transports, id];
    onChangeTransports(next);
  };

  const toggleLodging = (code: string) => {
    const next = lodgingCodes.includes(code)
      ? lodgingCodes.filter((item) => item !== code)
      : [...lodgingCodes, code];
    onChangeLodgingCodes(next);
  };

  return (
    <>
      <SectionCard icon="directions-car" title="Phương tiện" subtitle="Có thể chọn nhiều phương tiện">
        <View className="flex-row flex-wrap gap-2">
          {TRANSPORT_OPTIONS.map((item) => {
            const active = transports.includes(item.id);
            return (
              <Pressable
                key={item.id}
                onPress={() => toggleTransport(item.id)}
                style={{
                  borderColor: active ? colors.primary : colors.line,
                  backgroundColor: active ? colors.primarySoft : '#FFFFFF',
                }}
                className="flex-row items-center gap-1.5 rounded-full border px-3.5 py-2"
              >
                <Icon name={item.icon} size={16} color={active ? colors.primaryStrong : colors.muted} />
                <Text
                  className={`text-[12.5px] font-bold ${active ? 'text-[#0E7490]' : 'text-[#13364A]'}`}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SectionCard>

      <SectionCard icon="restaurant" title="Ăn uống" subtitle={diningSubtitle}>
        <View className="flex-row flex-wrap gap-2">
          <ChoiceChips<DiningStyle | 'ANY'>
            items={[{ code: 'ANY', name: 'Mọi phong cách' }, ...diningChoices]}
            selected={dining.length ? dining : ['ANY']}
            onSelect={(code) => onChangeDining(code === 'ANY' ? [] : toggleChoice(dining, code))}
          />
        </View>
      </SectionCard>

      {lodgingTypes.length > 0 ? (
        <SectionCard
          icon="hotel"
          title="Nghỉ ngơi"
          subtitle="Chọn loại lưu trú hoặc để trống để xem tất cả"
        >
          <View className="flex-row flex-wrap gap-2">
            {lodgingTypes.map((item) => (
              <Chip
                key={item.code}
                label={item.name}
                selected={lodgingCodes.includes(item.code)}
                onPress={() => toggleLodging(item.code)}
              />
            ))}
          </View>
        </SectionCard>
      ) : null}

      <SectionCard
        icon="tune"
        title="Ưu tiên gợi ý"
        subtitle="Chọn tiêu chí dùng để xếp hạng địa điểm"
      >
        <View className="gap-2">
          {PRIORITY_OPTIONS.map((item) => {
            const active = priority === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => onChangePriority(item.id)}
                style={{
                  borderColor: active ? colors.primary : colors.line,
                  backgroundColor: active ? colors.primarySoft : '#FFFFFF',
                }}
                className="flex-row items-center gap-2.5 rounded-2xl border px-3.5 py-2.5"
              >
                <Icon
                  name={active ? 'radio-button-checked' : 'radio-button-unchecked'}
                  size={19}
                  color={active ? colors.primary : '#A5B6BE'}
                />
                <Text className="flex-1 text-[13px] font-bold text-[#13364A]">{item.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </SectionCard>
    </>
  );
}
