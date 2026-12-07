import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { Text } from '../../ui/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { errorMessage } from '../../api/http';
import { tripFlowApi, type TravelPlanResponse } from '../../api/tripFlowApi';
import type { PlaceSummary } from '../../api/types';
import { userApi } from '../../api/userApi';
import { useAuth } from '../../auth/AuthProvider';
import { useFavorites } from '../../auth/FavoritesProvider';
import { LoginRequired } from '../../components/LoginRequired';
import { useRootNav } from '../../navigation/hooks';
import { colors, shadow } from '../../theme';
import { Chip, Cover, Sheet } from '../../ui/Bits';
import { Button } from '../../ui/Button';
import { Icon } from '../../ui/Icon';
import { EmptyState, ErrorState, Loading, Notice } from '../../ui/States';
import { FadeInView, PlaceCardSkeleton } from '../../ui/Motion';
import { formatDate } from '../../utils/format';
import { canEditPlan } from '../../utils/planStatus';

const PAGE_SIZE = 12;
type SortMode = 'recent' | 'name';
type GroupFilter = 'all' | 'lodging' | 'fnb' | 'attraction' | 'shopping';
const GROUP_FILTERS: { id: GroupFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'lodging', label: 'Lưu trú' },
  { id: 'fnb', label: 'Ẩm thực' },
  { id: 'attraction', label: 'Vui chơi & Tham quan' },
  { id: 'shopping', label: 'Mua sắm & Đặc sản' },
];
const SORT_OPTIONS: { id: SortMode; label: string }[] = [
  { id: 'recent', label: 'Mới lưu gần đây' },
  { id: 'name', label: 'Tên A - Z' },
];

function FavoriteCard({
  place,
  selected,
  onToggleSelect,
  onOpen,
  onRemove,
}: {
  place: PlaceSummary;
  selected: boolean;
  onToggleSelect: () => void;
  onOpen: () => void;
  onRemove: () => void;
}) {
  return (
    <View
      style={[
        shadow.card,
        selected ? { borderWidth: 2, borderColor: colors.primary } : undefined,
      ]}
      className="overflow-hidden rounded-[22px] bg-white"
    >
      <Pressable onPress={onOpen}>
        <Cover uri={place.coverUrl} height={165} icon="image" />
        <View className="absolute bottom-3 left-3 flex-row items-center gap-1 rounded-full bg-black/50 px-2.5 py-1">
          <Icon name="location-on" size={13} color="#FFFFFF" />
          <Text className="text-[10.5px] font-bold text-white">{place.province?.name ?? '—'}</Text>
        </View>
      </Pressable>
      <Pressable
        onPress={onToggleSelect}
        accessibilityLabel={selected ? 'Bỏ chọn địa điểm' : 'Chọn địa điểm để thêm vào chuyến đi'}
        className={`absolute left-3 top-3 h-9 w-9 items-center justify-center rounded-full border-2 ${
          selected ? 'border-[#0891B2] bg-[#0891B2]' : 'border-white/90 bg-black/35'
        }`}
      >
        {selected ? <Icon name="check" size={18} color="#FFFFFF" /> : null}
      </Pressable>
      <Pressable
        onPress={onRemove}
        accessibilityLabel="Bỏ yêu thích"
        className="absolute right-3 top-3 h-9 w-9 items-center justify-center rounded-full bg-white"
      >
        <Icon name="favorite" size={20} color="#E5484D" />
      </Pressable>
      <View className="px-4 pb-4 pt-3">
        <View className="flex-row items-start gap-3">
          <View className="min-w-0 flex-1">
            <Text numberOfLines={1} className="text-[16px] font-extrabold text-[#13364A]">
              {place.name}
            </Text>
            <View className="mt-1 flex-row items-center gap-1">
              <Icon name="star" size={15} color="#E0A100" />
              <Text className="text-[11.5px] font-bold text-[#13364A]">
                {place.rating ?? 'Mới'}
              </Text>
              <Text className="text-[11.5px] text-[#72818C]">({place.reviewCount} đánh giá)</Text>
            </View>
          </View>
          {place.category ? (
            <View className="items-end">
              <Text className="text-[10px] text-[#72818C]">Loại hình</Text>
              <Text
                numberOfLines={1}
                className="max-w-[120px] text-[13px] font-extrabold text-[#C2410C]"
              >
                {place.category.name}
              </Text>
            </View>
          ) : null}
        </View>
        <Pressable
          onPress={onOpen}
          className="mt-3 h-11 items-center justify-center rounded-2xl bg-[#ECFEFF]"
        >
          <Text className="text-[13px] font-bold text-[#0E7490]">Xem chi tiết</Text>
        </Pressable>
      </View>
    </View>
  );
}

/** Địa điểm yêu thích — GET /api/users/me/favorites (giống FavoritesPage của web) */
export default function FavoritesScreen() {
  const { user } = useAuth();
  const navigation = useRootNav();
  const { toggleFavorite, version } = useFavorites();
  const [places, setPlaces] = useState<PlaceSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [group, setGroup] = useState<GroupFilter>('all');
  const [sort, setSort] = useState<SortMode>('recent');
  const [retry, setRetry] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());
  const [pickingTrip, setPickingTrip] = useState(false);
  const [editablePlans, setEditablePlans] = useState<TravelPlanResponse[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(false);
  const [addingToTrip, setAddingToTrip] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const toggleSelect = (placeId: number) => {
    setActionNotice(null);
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(placeId)) next.delete(placeId);
      else next.add(placeId);
      return next;
    });
  };

  const openTripPicker = () => {
    setPickingTrip(true);
    setLoadingPlans(true);
    tripFlowApi
      .plans()
      .then((items) => setEditablePlans(items.filter(canEditPlan)))
      .catch(() => setEditablePlans([]))
      .finally(() => setLoadingPlans(false));
  };

  const addSelectedToPlan = async (plan: TravelPlanResponse) => {
    if (addingToTrip) return;
    const selectedPlaces = places.filter((item) => selectedIds.has(item.id));
    const planCodes = new Set(plan.recommendationOptions?.provinceCodes ?? []);
    const matching = selectedPlaces.filter((item) => {
      if (planCodes.size > 0 && item.province?.code) return planCodes.has(item.province.code);
      return !item.province?.name || item.province.name === plan.destination;
    });
    const mismatched = selectedPlaces.filter((item) => !matching.includes(item));

    if (matching.length === 0) {
      setPickingTrip(false);
      setActionNotice(
        `Không địa điểm nào thuộc ${plan.destination} (điểm đến của "${plan.title}") nên không thêm được. Hãy chọn chuyến đi khác hoặc địa điểm khác.`,
      );
      return;
    }

    setAddingToTrip(true);
    try {
      const results = await Promise.allSettled(
        matching.map((item) => tripFlowApi.addPlace(plan.planId, item.id)),
      );
      const failed = results.filter((item) => item.status === 'rejected').length;
      setPickingTrip(false);
      setSelectedIds(new Set());
      const baseMsg =
        failed === 0
          ? `Đã thêm ${matching.length} địa điểm vào chuyến đi.`
          : `Đã thêm ${matching.length - failed}/${matching.length} địa điểm phù hợp.`;
      const skipMsg =
        mismatched.length > 0
          ? ` Đã bỏ qua ${mismatched.length} địa điểm không thuộc ${plan.destination}.`
          : '';
      navigation.navigate('SelectedPlaces', { planId: plan.planId, notice: `${baseMsg}${skipMsg}` });
    } finally {
      setAddingToTrip(false);
    }
  };

  const createTripFromSelected = () => {
    const selectedPlaces = places.filter((item) => selectedIds.has(item.id));
    const favoritePlaceIds = selectedPlaces.map((item) => item.id);
    const favoriteProvinceCodes = [
      ...new Set(selectedPlaces.map((item) => item.province?.code).filter((c): c is string => Boolean(c))),
    ];
    setSelectedIds(new Set());
    navigation.navigate('PlanTrip', { favoritePlaceIds, favoriteProvinceCodes });
  };

  // Mỗi lần mở tab (hoặc đổi bộ lọc) tải lại trang đầu từ Backend
  useFocusEffect(
    useCallback(() => {
      if (!user) return;
      let active = true;
      setLoading(true);
      setLoadError(null);
      userApi
        .favorites({ page: 0, size: PAGE_SIZE, group, sort })
        .then((result) => {
          if (!active) return;
          setPlaces(result.items);
          setTotal(result.total);
          setPage(0);
        })
        .catch((failure: unknown) => active && setLoadError(errorMessage(failure)))
        .finally(() => active && setLoading(false));
      return () => {
        active = false;
      };
    }, [user, group, sort, retry, version]),
  );

  if (!user) {
    return (
      <LoginRequired
        title="Địa điểm yêu thích"
        message="Đăng nhập để lưu và xem lại các địa điểm bạn thích."
      />
    );
  }

  const loadMore = () => {
    if (loadingMore || loading || places.length >= total) return;
    const next = page + 1;
    setLoadingMore(true);
    userApi
      .favorites({ page: next, size: PAGE_SIZE, group, sort })
      .then((result) => {
        setPlaces((current) => {
          const seen = new Set(current.map((item) => item.id));
          return [...current, ...result.items.filter((item) => !seen.has(item.id))];
        });
        setTotal(result.total);
        setPage(next);
      })
      .catch(() => undefined)
      .finally(() => setLoadingMore(false));
  };

  const remove = (place: PlaceSummary) =>
    Alert.alert('Bỏ yêu thích', `Bỏ "${place.name}" khỏi danh sách yêu thích?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Bỏ yêu thích',
        style: 'destructive',
        onPress: () => {
          toggleFavorite(place.id);
          setPlaces((current) => current.filter((item) => item.id !== place.id));
          setTotal((current) => Math.max(0, current - 1));
        },
      },
    ]);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <FlatList
        data={loading || loadError ? [] : places}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: selectedIds.size > 0 ? 128 : 32,
          gap: 14,
        }}
        /* Hiệu ứng kéo xuống làm mới (Pull-to-Refresh) danh sách yêu thích */
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              setRetry((n) => n + 1);
              setTimeout(() => setRefreshing(false), 600);
            }}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListHeaderComponent={
          <View>
            <View className="flex-row items-baseline gap-2">
              <Text className="text-[22px] font-extrabold text-[#13364A]">Địa điểm yêu thích</Text>
              <Text className="text-[12px] font-semibold text-[#0891B2]">
                ({total} điểm đã lưu)
              </Text>
            </View>
            <Text className="mt-1 text-[12px] text-[#72818C]">
              Bấm vào ô tròn trên mỗi địa điểm để chọn, rồi thêm vào chuyến đi hoặc tạo chuyến đi
              mới từ đây.
            </Text>
            {actionNotice ? (
              <View className="mt-2.5">
                <Notice tone="warning">{actionNotice}</Notice>
              </View>
            ) : null}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingVertical: 12 }}
            >
              {GROUP_FILTERS.map((item) => (
                <Chip
                  key={item.id}
                  label={item.label}
                  selected={group === item.id}
                  onPress={() => setGroup(item.id)}
                />
              ))}
            </ScrollView>
            <View className="mb-1 flex-row gap-2">
              {SORT_OPTIONS.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={() => setSort(item.id)}
                  className={`rounded-full px-3 py-1.5 ${sort === item.id ? 'bg-[#0F2A3B]' : 'bg-[#EEF3F5]'}`}
                >
                  <Text
                    className={`text-[11.5px] font-bold ${sort === item.id ? 'text-white' : 'text-[#557080]'}`}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        }
        renderItem={({ item, index }) => (
          <FadeInView delay={Math.min(index, 5) * 45} offset={10} duration={240}>
            <FavoriteCard
              place={item}
              selected={selectedIds.has(item.id)}
              onToggleSelect={() => toggleSelect(item.id)}
              onOpen={() => navigation.navigate('PlaceDetail', { placeId: item.id })}
              onRemove={() => remove(item)}
            />
          </FadeInView>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={
          loading ? (
            <View className="gap-3.5">
              <PlaceCardSkeleton compact />
              <PlaceCardSkeleton compact />
              <PlaceCardSkeleton compact />
            </View>
          ) : loadError ? (
            <ErrorState message={loadError} onRetry={() => setRetry((n) => n + 1)} />
          ) : (
            <EmptyState
              icon="favorite-border"
              title={
                group !== 'all'
                  ? 'Không có địa điểm nào trong nhóm này'
                  : 'Chưa có địa điểm yêu thích'
              }
              message="Bấm vào trái tim trên địa điểm bạn thích để lưu lại xem sau."
              action={
                <Button
                  title="Khám phá địa điểm"
                  icon="explore"
                  onPress={() => navigation.navigate('Tabs', { screen: 'Explore' })}
                />
              }
            />
          )
        }
        ListFooterComponent={loadingMore ? <Loading label="Đang tải thêm…" /> : null}
      />

      {selectedIds.size > 0 ? (
        <View
          style={shadow.card}
          className="absolute bottom-3 left-3 right-3 rounded-2xl border border-[#BAE6FD] bg-white p-3"
        >
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-[12.5px] font-extrabold text-[#13364A]">
              Đã chọn {selectedIds.size} địa điểm
            </Text>
            <Pressable onPress={() => setSelectedIds(new Set())} hitSlop={6}>
              <Text className="text-[12px] font-bold text-[#0891B2]">Bỏ chọn</Text>
            </Pressable>
          </View>
          <View className="flex-row gap-2">
            <View className="flex-1">
              <Button
                title="Thêm vào chuyến đi có sẵn"
                variant="secondary"
                size="sm"
                onPress={openTripPicker}
              />
            </View>
            <View className="flex-1">
              <Button title="Tạo kế hoạch mới" size="sm" onPress={createTripFromSelected} />
            </View>
          </View>
        </View>
      ) : null}

      <Sheet
        visible={pickingTrip}
        onClose={() => setPickingTrip(false)}
        title="Thêm vào chuyến đi nào?"
      >
        {loadingPlans ? (
          <Loading />
        ) : editablePlans.length === 0 ? (
          <Text className="py-4 text-center text-[13px] text-[#72818C]">
            Bạn chưa có chuyến đi nào còn sửa được (Bản nháp/Đã lên kế hoạch).
          </Text>
        ) : (
          <View className="gap-2">
            {editablePlans.map((plan) => (
              <Pressable
                key={plan.planId}
                disabled={addingToTrip}
                onPress={() => void addSelectedToPlan(plan)}
                className="flex-row items-center gap-3 rounded-2xl border border-[#E3E7F0] bg-[#F8FCFD] p-3"
              >
                <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#ECFEFF]">
                  <Icon name="luggage" size={20} color={colors.primaryStrong} />
                </View>
                <View className="min-w-0 flex-1">
                  <Text numberOfLines={1} className="text-[14px] font-extrabold text-[#13364A]">
                    {plan.title}
                  </Text>
                  <Text numberOfLines={1} className="text-[12px] text-[#72818C]">
                    {plan.destination} · {formatDate(plan.startDate)}
                  </Text>
                </View>
                <Icon name="chevron-right" size={20} color={colors.muted} />
              </Pressable>
            ))}
          </View>
        )}
      </Sheet>
    </SafeAreaView>
  );
}
