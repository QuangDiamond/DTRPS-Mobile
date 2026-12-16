import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, FlatList, Image, Pressable, ScrollView, View } from 'react-native';
import { Text } from '../../ui/Typography';
import { errorMessage } from '../../api/http';
import { referenceApi } from '../../api/referenceApi';
import { useFavorites } from '../../auth/FavoritesProvider';
import {
  toAiTripPlace,
  tripFlowApi,
  type AiRecommendationResponse,
  type PartnerPlace,
  type TravelPlanResponse,
  type TripPlace,
} from '../../api/tripFlowApi';
import PlacesMap, { hasCoordinate, type PlacesMapHandle } from '../../components/PlacesMap';
import type { RootScreenProps } from '../../navigation/types';
import { colors, shadow } from '../../theme';
import { Chip, Cover, FlowProgress, remoteImageSource } from '../../ui/Bits';
import { Button } from '../../ui/Button';
import { Icon } from '../../ui/Icon';
import { Header, Screen } from '../../ui/Screen';
import { EmptyState, ErrorState, Notice } from '../../ui/States';
import { FadeInView, PlaceCardSkeleton, ScalePressable } from '../../ui/Motion';
import { hapticLight } from '../../ui/haptic';
import { countDays, formatMoney } from '../../utils/format';

/** Màu huy hiệu độ phù hợp: ≥75 rất phù hợp, ≥55 phù hợp, còn lại có thể bạn thích */
export const matchColor = (percent: number) =>
  percent >= 75 ? '#087A78' : percent >= 55 ? '#2E8B57' : '#6B7C89';

const sections = [
  { id: 'visit', label: 'Tham quan' },
  { id: 'fnb', label: 'Ăn uống' },
  { id: 'lodging', label: 'Nghỉ ngơi' },
] as const;
type SectionId = (typeof sections)[number]['id'];
const PAGE_SIZE = 3;
const sectionFor = (place: TripPlace): SectionId =>
  place.categoryGroup === 'fnb' || place.categoryGroup === 'lodging' ? place.categoryGroup : 'visit';

const priceLabel = (place: TripPlace) =>
  place.estimatedCost === null
    ? 'Chưa có giá tham khảo'
    : place.estimatedCost === 0
      ? 'Miễn phí'
      : formatMoney(place.estimatedCost, place.currency ?? 'VND');

function SuggestionCard({
  place,
  selected,
  busy,
  favorite = false,
  tone = 'teal',
  onOpen,
  onToggle,
}: {
  place: TripPlace;
  selected: boolean;
  busy: boolean;
  favorite?: boolean;
  tone?: 'teal' | 'rose';
  onOpen: () => void;
  onToggle: () => void;
}) {
  const [showWhy, setShowWhy] = useState(false);
  const isRose = tone === 'rose';
  const hasWhy = (place.aiReasons?.length ?? 0) > 0 || (place.aiCautions?.length ?? 0) > 0;
  return (
    <View
      style={shadow.card}
      className={`overflow-hidden rounded-[20px] border bg-white ${
        isRose ? 'border-[#FECDD3]' : 'border-[#E7EBEF]'
      }`}
    >
      <Pressable onPress={onOpen}>
        {/* Bọc ảnh + badge trong khung relative riêng để badge loại hình nằm trên ảnh, không đè lên giá */}
        <View className="relative">
          <Cover uri={place.imageUrl} height={150} />
          {/* Nhãn nhận diện địa điểm người dùng đã thả tim Yêu thích */}
          {favorite ? (
            <View className="absolute left-2 top-2 flex-row items-center gap-1 rounded-full bg-[#FFE4E6]/95 px-2.5 py-1">
              <Icon name="favorite" size={13} color="#E11D48" />
              <Text className="text-[10.5px] font-extrabold text-[#BE123C]">Yêu thích</Text>
            </View>
          ) : null}
          <View className="absolute bottom-2 left-2 max-w-[70%] rounded-full bg-white/95 px-2.5 py-1">
            <Text
              numberOfLines={1}
              className={`text-[10.5px] font-bold ${isRose ? 'text-[#BE123C]' : 'text-[#075C66]'}`}
            >
              {place.categoryName ?? 'Địa điểm du lịch'}
            </Text>
          </View>
          {place.aiMatchPercent !== undefined ? (
            <View
              style={{ backgroundColor: matchColor(place.aiMatchPercent) }}
              className="absolute right-2 top-2 flex-row items-center gap-1 rounded-full px-2.5 py-1"
            >
              <Icon name="auto-awesome" size={13} color="#FFFFFF" />
              <Text className="text-[11px] font-extrabold text-white">
                {place.aiMatchPercent}% phù hợp
              </Text>
            </View>
          ) : null}
        </View>
        <View className="px-3.5 pb-2 pt-3">
          <Text numberOfLines={2} className="text-[14.5px] font-extrabold leading-5 text-[#13364A]">
            {place.name}
          </Text>
          <View className="mt-1 flex-row items-start gap-1">
            <Icon name="location-on" size={15} color="#72818C" />
            <Text numberOfLines={2} className="flex-1 text-[11.5px] text-[#72818C]">
              {place.address || place.province || 'Chưa có địa chỉ'}
            </Text>
          </View>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="text-[12.5px] font-extrabold text-[#087A78]">{priceLabel(place)}</Text>
            <Text className="text-[10.5px] text-[#8C9AA3]">
              {place.aiRank !== undefined
                ? `${place.aiMatchLabel ?? 'Gợi ý'} · Xếp hạng #${place.aiRank}`
                : 'Địa điểm đã chọn'}
            </Text>
          </View>
        </View>
      </Pressable>

      {hasWhy ? (
        <View className="px-3.5">
          <Pressable
            onPress={() => setShowWhy((open) => !open)}
            className="flex-row items-center justify-between rounded-lg bg-[#F1FAF8] px-2.5 py-2"
          >
            <View className="flex-row items-center gap-1">
              <Icon name="lightbulb" size={15} color="#075C66" />
              <Text className="text-[11.5px] font-bold text-[#075C66]">Vì sao gợi ý?</Text>
            </View>
            <Icon name={showWhy ? 'expand-less' : 'expand-more'} size={18} color="#075C66" />
          </Pressable>
          {showWhy ? (
            <View className="mt-2 gap-1.5">
              {place.aiReasons?.map((reason) => (
                <View key={reason} className="flex-row items-start gap-1.5">
                  <Icon name="check-circle" size={14} color="#087A78" style={{ marginTop: 2 }} />
                  <Text className="flex-1 text-[12px] leading-[18px] text-[#13364A]">{reason}</Text>
                </View>
              ))}
              {place.aiCautions?.map((caution) => (
                <View key={caution} className="flex-row items-start gap-1.5">
                  <Icon name="warning" size={14} color="#D97706" style={{ marginTop: 2 }} />
                  <Text className="flex-1 text-[12px] leading-[18px] text-[#92400E]">
                    {caution}
                  </Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      ) : null}

      <View className="px-3.5 pb-3.5 pt-2.5">
        <Pressable
          onPress={onToggle}
          disabled={busy}
          style={{
            backgroundColor: isRose
              ? selected
                ? '#FFE4E6'
                : '#E11D48'
              : selected
                ? '#DAF5EA'
                : '#0E7490',
            opacity: busy ? 0.6 : 1,
          }}
          className="h-10 flex-row items-center justify-center gap-1.5 rounded-xl"
        >
          <Icon
            name={selected ? 'check-circle' : 'add'}
            size={18}
            color={selected ? (isRose ? '#BE123C' : '#075C66') : '#FFFFFF'}
          />
          <Text
            style={{ color: selected ? (isRose ? '#BE123C' : '#075C66') : '#FFFFFF' }}
            className="text-[12px] font-extrabold"
          >
            {selected ? 'Đã chọn · Bỏ chọn' : 'Thêm vào kế hoạch'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

/** Thẻ gọn của khu "Đối tác đã xác minh" — tông Xanh Dương nhận diện riêng */
function PartnerCard({
  place,
  selected,
  busy,
  onOpen,
  onToggle,
}: {
  place: PartnerPlace;
  selected: boolean;
  busy: boolean;
  onOpen: () => void;
  onToggle: () => void;
}) {
  return (
    <View
      style={shadow.card}
      className="w-[270px] rounded-2xl border border-[#DBEAFE] bg-white p-2.5"
    >
      <Pressable onPress={onOpen} className="flex-row gap-2.5">
        <View className="h-[72px] w-[72px] overflow-hidden rounded-xl bg-[#DCEFEB]">
          {place.coverUrl ? (
            <Image
              source={remoteImageSource(place.coverUrl)}
              style={{ width: '100%', height: '100%' }}
            />
          ) : null}
        </View>
        <View className="min-w-0 flex-1">
          <Text
            numberOfLines={2}
            className="text-[13px] font-extrabold leading-[17px] text-[#13364A]"
          >
            {place.name}
          </Text>
          {place.verified ? (
            <View className="mt-1 flex-row items-center gap-1 self-start rounded-full bg-[#E8F1FF] px-2 py-0.5">
              <Icon name="verified" size={13} color={colors.verified} />
              <Text className="text-[10px] font-bold text-[#1F5FBF]">Đối tác đã xác minh</Text>
            </View>
          ) : null}
          <Text numberOfLines={1} className="mt-1 text-[11px] text-[#72818C]">
            {[place.categoryName, place.businessName].filter(Boolean).join(' · ')}
          </Text>
          <View className="mt-0.5 flex-row items-center gap-1">
            <Icon name="star" size={13} color="#E0A100" />
            <Text className="text-[11px] text-[#72818C]">
              {place.rating !== null
                ? `${place.rating} (${place.reviewCount} đánh giá)`
                : 'Chưa có đánh giá'}
            </Text>
          </View>
        </View>
      </Pressable>
      {/* Hiệu ứng nhún lò xo (ScalePressable) khi bấm nút chọn Đối tác */}
      <ScalePressable
        scaleTo={0.95}
        onPress={onToggle}
        disabled={busy}
        style={{ backgroundColor: selected ? '#DBEAFE' : '#1D4ED8', opacity: busy ? 0.6 : 1 }}
        className="mt-2 h-9 flex-row items-center justify-center gap-1.5 rounded-xl"
      >
        <Icon
          name={selected ? 'check-circle' : 'add'}
          size={17}
          color={selected ? '#1E40AF' : '#FFFFFF'}
        />
        <Text
          style={{ color: selected ? '#1E40AF' : '#FFFFFF' }}
          className="text-[11.5px] font-extrabold"
        >
          {selected ? 'Đã chọn · Bỏ chọn' : 'Thêm vào kế hoạch'}
        </Text>
      </ScalePressable>
    </View>
  );
}

/** Thẻ gọn của khu "Yêu thích tại thành phố này" — tông Hồng San Hô, vẫn giữ % phù hợp AI */
function FavoriteSuggestionCard({
  place,
  selected,
  busy,
  onOpen,
  onToggle,
}: {
  place: TripPlace;
  selected: boolean;
  busy: boolean;
  onOpen: () => void;
  onToggle: () => void;
}) {
  return (
    <View
      style={shadow.card}
      className="w-[270px] overflow-hidden rounded-2xl border border-[#FECDD3] bg-white"
    >
      <Pressable onPress={onOpen}>
        <View className="relative">
          <Cover uri={place.imageUrl} height={112} />
          <View className="absolute left-2 top-2 flex-row items-center gap-1 rounded-full bg-[#FFE4E6]/95 px-2 py-0.5">
            <Icon name="favorite" size={12} color="#E11D48" />
            <Text className="text-[10px] font-extrabold text-[#BE123C]">Yêu thích</Text>
          </View>
          {place.aiMatchPercent !== undefined ? (
            <View
              style={{ backgroundColor: matchColor(place.aiMatchPercent) }}
              className="absolute right-2 top-2 flex-row items-center gap-1 rounded-full px-2 py-0.5"
            >
              <Icon name="auto-awesome" size={12} color="#FFFFFF" />
              <Text className="text-[10.5px] font-extrabold text-white">
                {place.aiMatchPercent}% phù hợp
              </Text>
            </View>
          ) : null}
        </View>
        <View className="px-2.5 pb-1.5 pt-2">
          <Text numberOfLines={1} className="text-[13px] font-extrabold text-[#13364A]">
            {place.name}
          </Text>
          <Text numberOfLines={1} className="mt-0.5 text-[11px] text-[#72818C]">
            {place.address || place.province || 'Chưa có địa chỉ'}
          </Text>
          <Text className="mt-1 text-[11.5px] font-extrabold text-[#BE123C]">
            {priceLabel(place)}
          </Text>
        </View>
      </Pressable>
      <View className="px-2.5 pb-2.5 pt-1">
        {/* Hiệu ứng nhún lò xo (ScalePressable) khi bấm nút chọn địa điểm Yêu thích */}
        <ScalePressable
          scaleTo={0.95}
          onPress={onToggle}
          disabled={busy}
          style={{ backgroundColor: selected ? '#FFE4E6' : '#E11D48', opacity: busy ? 0.6 : 1 }}
          className="h-9 flex-row items-center justify-center gap-1.5 rounded-xl"
        >
          <Icon
            name={selected ? 'check-circle' : 'add'}
            size={17}
            color={selected ? '#BE123C' : '#FFFFFF'}
          />
          <Text
            style={{ color: selected ? '#BE123C' : '#FFFFFF' }}
            className="text-[11.5px] font-extrabold"
          >
            {selected ? 'Đã chọn · Bỏ chọn' : 'Thêm vào kế hoạch'}
          </Text>
        </ScalePressable>
      </View>
    </View>
  );
}

/** Gợi ý địa điểm cho chuyến đi (bước 3) — giống SuggestedPlacesPage của web */
export default function SuggestedPlacesScreen({
  navigation,
  route,
}: RootScreenProps<'Suggestions'>) {
  const { planId } = route.params;
  const { isFavorite } = useFavorites();
  const mapRef = useRef<PlacesMapHandle>(null);
  const [plan, setPlan] = useState<TravelPlanResponse | null>(null);
  const [places, setPlaces] = useState<TripPlace[]>([]);
  const [aiSummary, setAiSummary] = useState<AiRecommendationResponse | null>(null);
  const [partners, setPartners] = useState<PartnerPlace[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [section, setSection] = useState<SectionId>('visit');
  const [filters, setFilters] = useState<Partial<Record<SectionId, string>>>({});
  const [pages, setPages] = useState<Partial<Record<SectionId, number>>>({});
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [province, setProvince] = useState<string | null>(null);
  const category = filters[section] ?? 'all';
  const [activeId, setActiveId] = useState<string | null>(null);
  const [busyPlaceId, setBusyPlaceId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [showMap, setShowMap] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    const preloaded =
      retryCount === 0 && route.params.recommendation?.planId === planId
        ? route.params.recommendation
        : null;
    Promise.all([
      tripFlowApi.plan(planId),
      preloaded ? Promise.resolve(preloaded) : tripFlowApi.recommendedPlaces(planId),
      tripFlowApi.selectedPlaces(planId),
      referenceApi.categories().catch(() => []),
    ])
      .then(([savedPlan, recommended, selected, groups]) => {
        if (!active) return;
        const categoryNames = new Map(
          groups
            .flatMap((group) => [group, ...group.subtypes])
            .map((item) => [item.code, item.name] as const),
        );
        const categoryGroups = new Map(
          groups.flatMap((group) => [group, ...group.subtypes].map((item) => [item.code, group.code] as const)),
        );
        const aiPlaces = recommended.items.map((item) => ({
          ...toAiTripPlace(item, savedPlan.destination),
          categoryGroup: item.categoryGroup ?? categoryGroups.get(item.categoryCode ?? ''),
          categoryName: categoryNames.get(item.categoryCode ?? '') ?? item.categoryCode,
        }));
        const aiIds = new Set(aiPlaces.map((item) => item.placeId));
        // Giữ các địa điểm đã chọn trước đó để có thể bỏ chọn
        const alreadySelected = selected.places.filter((item) => !aiIds.has(item.placeId)).map((item) => ({
          ...item, categoryGroup: item.categoryGroup ?? categoryGroups.get(item.categoryCode ?? ''),
        }));
        setPlan(savedPlan);
        setAiSummary(recommended);
        setPlaces([...aiPlaces, ...alreadySelected]);
        setSelectedIds(new Set(selected.places.map((item) => item.placeId)));
      })
      .catch((caught: unknown) => active && setError(errorMessage(caught)))
      .finally(() => active && setLoading(false));
    // Khu đối tác: lỗi thì chỉ ẩn, không chặn danh sách gợi ý
    tripFlowApi
      .partnerPlaces(planId)
      .then((items) => active && setPartners(items))
      .catch(() => active && setPartners([]));
    return () => {
      active = false;
    };
  }, [planId, retryCount, route.params.recommendation]);

  // Quay lại từ màn chi tiết / đã chọn: đồng bộ lại danh sách đã chọn
  useEffect(
    () =>
      navigation.addListener('focus', () => {
        tripFlowApi
          .selectedPlaces(planId)
          .then((selected) => setSelectedIds(new Set(selected.places.map((item) => item.placeId))))
          .catch(() => undefined);
      }),
    [navigation, planId],
  );

  const favoritePlaces = useMemo(() => places.filter((place) => isFavorite(place.placeId)), [places, isFavorite]);
  const provinces = [...new Set(places.flatMap((place) => place.province ? [place.province] : []))].sort();
  const scoped = places.filter((place) =>
    (!province || place.province === province) && (!favoritesOnly || isFavorite(place.placeId)),
  );
  const sectionPlaces = scoped.filter((place) => sectionFor(place) === section);
  const categories = new Map<string, string>([['all', 'Tất cả']]);
  for (const place of sectionPlaces) categories.set(place.categoryCode ?? 'uncategorized', place.categoryName ?? 'Khác');
  const filtered = sectionPlaces.filter((place) => category === 'all' || (place.categoryCode ?? 'uncategorized') === category);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(pages[section] ?? 1, pageCount);
  const visiblePlaces = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const changePage = (next: number) => setPages((current) => ({ ...current, [section]: next }));
  const changeProvince = (name: string | null) => {
    setProvince(name);
    setPages({});
    setFilters({});
  };
  const mapPoints = visiblePlaces.filter(hasCoordinate).map((place, index) => ({
    id: String(place.placeId),
    latitude: place.latitude,
    longitude: place.longitude,
    label: String(place.aiRank ?? index + 1),
    title: place.name,
  }));

  const togglePlace = async (placeId: number) => {
    if (busyPlaceId !== null) return;
    const wasSelected = selectedIds.has(placeId);
    setBusyPlaceId(placeId);
    setActionError(null);
    try {
      if (wasSelected) await tripFlowApi.removePlace(planId, placeId);
      else await tripFlowApi.addPlace(planId, placeId);
      setSelectedIds((current) => {
        const next = new Set(current);
        if (wasSelected) next.delete(placeId);
        else next.add(placeId);
        return next;
      });
    } catch (caught) {
      setActionError(errorMessage(caught));
    } finally {
      setBusyPlaceId(null);
    }
  };

  // Hiệu ứng giỏ địa điểm nảy bật (pop) mỗi khi người dùng chọn thêm địa điểm vào chuyến đi
  const basketPop = useRef(new Animated.Value(1)).current;
  const prevSelectedCountRef = useRef(selectedIds.size);

  useEffect(() => {
    if (selectedIds.size > prevSelectedCountRef.current) {
      // Rung xúc giác nhẹ đồng bộ khi giỏ địa điểm nảy bật
      hapticLight();
      Animated.sequence([
        Animated.timing(basketPop, { toValue: 1.32, duration: 110, useNativeDriver: true }),
        Animated.spring(basketPop, {
          toValue: 1,
          useNativeDriver: true,
          speed: 24,
          bounciness: 10,
        }),
      ]).start();
    }
    prevSelectedCountRef.current = selectedIds.size;
  }, [selectedIds.size, basketPop]);

  const openDetail = (placeId: number) =>
    navigation.navigate('SuggestionDetail', { planId, placeId });

  const header = (
    <View className="bg-white">
      <Header
        title="Địa điểm cho chuyến đi"
        subtitle={
          plan
            ? `${plan.destination} • ${countDays(plan.startDate, plan.endDate)} ngày • ${plan.groupSize} người`
            : undefined
        }
        onBack={() => navigation.goBack()}
        right={
          <Animated.View style={{ transform: [{ scale: basketPop }] }}>
            <Pressable
              onPress={() => navigation.navigate('SelectedPlaces', { planId })}
              className="flex-row items-center gap-1 rounded-full bg-[#ECFEFF] px-3 py-2"
            >
              <Icon name="shopping-basket" size={17} color={colors.primaryStrong} />
              <Text className="text-[12px] font-bold text-[#0E7490]">({selectedIds.size})</Text>
            </Pressable>
          </Animated.View>
        }
      />
      <FlowProgress current={3} />
    </View>
  );

  if (loading) {
    return (
      <Screen header={header}>
        <View className="gap-3.5">
          <PlaceCardSkeleton />
          <PlaceCardSkeleton />
          <PlaceCardSkeleton />
        </View>
      </Screen>
    );
  }
  if (error || !plan) {
    return (
      <Screen header={header}>
        <ErrorState
          message={error ?? 'Không tải được kế hoạch.'}
          onRetry={() => setRetryCount((n) => n + 1)}
        />
      </Screen>
    );
  }

  const listHeader = (
    <View>
      <View className="mb-3 rounded-2xl border border-[#DDEDE7] bg-[#F4FBF8] p-3">
        <View className="flex-row items-center gap-1.5">
          <Icon name="travel-explore" size={18} color="#075C66" />
          <Text className="text-[13.5px] font-extrabold text-[#13364A]">
            Địa điểm gợi ý cho chuyến đi
          </Text>
        </View>
        <Text className="mt-1 text-[11.5px] leading-5 text-[#72818C]">
          {aiSummary?.degraded
            ? 'SmartTravel tạm thời không khả dụng; hệ thống dùng loại hình, ngân sách và đánh giá để xếp hạng.'
            : 'Địa điểm được xếp hạng theo mức độ phù hợp với sở thích, loại hình, ngân sách và đánh giá của địa điểm.'}{' '}
          Bạn có thể thêm hoặc bỏ địa điểm.
        </Text>
        {aiSummary ? (
          <Text className="mt-1 text-[11.5px] font-semibold text-[#557080]">
            Cần khoảng {aiSummary.needed} điểm · Có {aiSummary.available} ứng viên · SmartTravel gợi
            ý {aiSummary.items.length} địa điểm
          </Text>
        ) : null}
      </View>

      {aiSummary && aiSummary.warnings.length > 0 ? (
        <Notice tone="warning">{aiSummary.warnings.join('\n')}</Notice>
      ) : null}
      {actionError ? <Notice tone="danger">{actionError}</Notice> : null}

      {/* Bản đồ */}
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-[13px] font-bold text-[#557080]">
          {mapPoints.length} địa điểm có tọa độ
        </Text>
        <Pressable onPress={() => setShowMap((v) => !v)} className="flex-row items-center gap-1">
          <Icon name={showMap ? 'map' : 'map'} size={16} color={colors.primary} />
          <Text className="text-[12.5px] font-bold text-[#0891B2]">
            {showMap ? 'Ẩn bản đồ' : 'Xem bản đồ'}
          </Text>
        </Pressable>
      </View>
      {showMap && mapPoints.length > 0 ? (
        <View style={{ height: 220, borderRadius: 20, overflow: 'hidden', marginBottom: 14 }}>
          <PlacesMap ref={mapRef} points={mapPoints} activeId={activeId} onSelect={setActiveId} />
        </View>
      ) : null}

      {/* Khu Đối tác đã xác minh (Tông Xanh Dương, hiệu ứng trượt hiện mượt FadeInView) */}
      {partners.length > 0 ? (
        <FadeInView offset={10} duration={260}>
          <View className="mb-4 rounded-[20px] border border-[#BFDBFE] bg-[#EFF6FF] p-3">
            <View className="flex-row items-center gap-1.5">
              <Icon name="verified" size={18} color="#1D4ED8" />
              <Text className="flex-1 text-[13.5px] font-extrabold text-[#1E3A8A]">
                Đối tác tại {plan.destination}
              </Text>
              <View className="rounded-full bg-[#2563EB] px-2 py-0.5">
                <Text className="text-[10.5px] font-bold text-white">{partners.length}</Text>
              </View>
            </View>
            <Text className="mb-3 mt-1 text-[11px] leading-4 text-[#3B5998]">
              Địa điểm do doanh nghiệp đã được xác minh đăng ký. Không tính vào % phù hợp.
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 10, paddingBottom: 2 }}
            >
              {partners.map((partner) => (
                <PartnerCard
                  key={partner.placeId}
                  place={partner}
                  selected={selectedIds.has(partner.placeId)}
                  busy={busyPlaceId !== null}
                  onOpen={() => openDetail(partner.placeId)}
                  onToggle={() => void togglePlace(partner.placeId)}
                />
              ))}
            </ScrollView>
          </View>
        </FadeInView>
      ) : null}

      {/* Khu Yêu thích tại tỉnh đến (Tông Hồng San Hô, hiệu ứng trượt hiện mượt FadeInView, vẫn giữ % phù hợp) */}
      {favoritePlaces.length > 0 ? (
        <FadeInView delay={60} offset={10} duration={260}>
          <View className="mb-4 rounded-[20px] border border-[#FECDD3] bg-[#FFF1F2] p-3">
            <View className="flex-row items-center gap-1.5">
              <Icon name="favorite" size={18} color="#E11D48" />
              <Text className="flex-1 text-[13.5px] font-extrabold text-[#881337]">
                Yêu thích của bạn tại {plan.destination}
              </Text>
              <View className="rounded-full bg-[#E11D48] px-2 py-0.5">
                <Text className="text-[10.5px] font-bold text-white">{favoritePlaces.length}</Text>
              </View>
            </View>
            <Text className="mb-3 mt-1 text-[11px] leading-4 text-[#9F1239]">
              Các địa điểm bạn đã thả tim tại {plan.destination}, kèm % phù hợp theo chuyến đi này.
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 10, paddingBottom: 2 }}
            >
              {favoritePlaces.map((fav) => (
                <FavoriteSuggestionCard
                  key={`fav-${fav.placeId}`}
                  place={fav}
                  selected={selectedIds.has(fav.placeId)}
                  busy={busyPlaceId !== null}
                  onOpen={() => openDetail(fav.placeId)}
                  onToggle={() => void togglePlace(fav.placeId)}
                />
              ))}
            </ScrollView>
          </View>
        </FadeInView>
      ) : null}

      {(plan.recommendationOptions?.provinceCodes?.length ?? 0) > 1 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 12 }}>
          <Chip label="Mọi tỉnh/thành" selected={!province} onPress={() => changeProvince(null)} />
          {provinces.map((name) => (
            <Chip key={name} label={name} selected={province === name} onPress={() => changeProvince(name)} />
          ))}
        </ScrollView>
      ) : null}
      {favoritePlaces.length || favoritesOnly ? (
        <View className="mb-3 self-start">
          <Chip label="Chỉ hiện yêu thích" icon="favorite" selected={favoritesOnly} onPress={() => {
            setFavoritesOnly(!favoritesOnly);
            setPages({});
            setFilters({});
          }} />
        </View>
      ) : null}
      <View className="mb-3 flex-row flex-wrap gap-2">
        {sections.map((item) => (
          <Chip key={item.id} label={item.label} count={scoped.filter((place) => sectionFor(place) === item.id).length}
            selected={item.id === section} onPress={() => setSection(item.id)} />
        ))}
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 12 }}>
        {[...categories].map(([id, label]) => (
          <Chip key={id} label={label} selected={id === category} onPress={() => {
            setFilters((current) => ({ ...current, [section]: id }));
            changePage(1);
          }} />
        ))}
      </ScrollView>
    </View>
  );

  return (
    <Screen
      header={header}
      scroll={false}
      footer={
        <View className="border-t border-[#EEF1F5] bg-white px-4 pb-4 pt-3">
          <Button
            title={
              selectedIds.size > 0
                ? `Xem ${selectedIds.size} địa điểm đã chọn`
                : 'Chọn địa điểm để tiếp tục'
            }
            icon="shopping-basket"
            iconRight="arrow-forward"
            disabled={selectedIds.size === 0 || busyPlaceId !== null}
            onPress={() => navigation.navigate('SelectedPlaces', { planId })}
          />
        </View>
      }
    >
      <FlatList
        data={visiblePlaces}
        keyExtractor={(item) => String(item.placeId)}
        contentContainerStyle={{ padding: 16, paddingBottom: 24, gap: 14 }}
        ListHeaderComponent={listHeader}
        renderItem={({ item, index }) => (
          <FadeInView
            key={`${section}-${page}-${item.placeId}`}
            delay={Math.min(index * 55, 165)}
            offset={10}
          >
            <SuggestionCard
              place={item}
              favorite={isFavorite(item.placeId)}
              tone={favoritesOnly ? 'rose' : 'teal'}
              selected={selectedIds.has(item.placeId)}
              busy={busyPlaceId !== null}
              onOpen={() => {
                setActiveId(String(item.placeId));
                openDetail(item.placeId);
              }}
              onToggle={() => void togglePlace(item.placeId)}
            />
          </FadeInView>
        )}
        ListFooterComponent={pageCount > 1 ? (
          <View className="flex-row items-center justify-center gap-3">
            <Chip label="Trang trước" onPress={page > 1 ? () => changePage(page - 1) : undefined} />
            <Text className="text-[12px] font-bold text-[#557080]">{page}/{pageCount}</Text>
            <Chip label="Trang sau" onPress={page < pageCount ? () => changePage(page + 1) : undefined} />
          </View>
        ) : null}
        ListEmptyComponent={
          <EmptyState
            title="Chưa có địa điểm phù hợp"
            message="SmartTravel chưa tìm thấy địa điểm khớp điểm đến và danh mục đã chọn. Bạn vẫn có thể mở danh sách địa điểm đã chọn ở nút bên trên."
          />
        }
      />
    </Screen>
  );
}
