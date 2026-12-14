import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { Text, TextInput } from '../ui/Typography';
import { errorMessage } from '../api/http';
import { placesApi } from '../api/placesApi';
import { referenceApi } from '../api/referenceApi';
import { tripFlowApi, type ItineraryOverview, type ItineraryOverviewDay } from '../api/tripFlowApi';
import { ChoiceChips } from './PlanForm';
import type { PlaceSummary, ReferenceItem } from '../api/types';
import { colors } from '../theme';
import { Sheet } from '../ui/Bits';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Notice } from '../ui/States';
import { formatDate } from '../utils/format';

/** "0830" / "8:30" → "08:30" */
function normalizeTime(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}
const validTime = (value: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

/** Tự gợi ý khung giờ nối tiếp sau hoạt động cuối trong ngày (mặc định 09:00 – 11:00). */
function suggestNextSlot(day: ItineraryOverviewDay | null): { start: string; end: string } {
  if (!day) return { start: '09:00', end: '11:00' };
  const toMin = (hhmm: string | null) => {
    if (!hhmm) return null;
    const [h, m] = hhmm.slice(0, 5).split(':').map(Number);
    return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null;
  };
  const fmt = (mins: number) =>
    `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
  const ends = day.activities
    .map((a) => toMin(a.endTime) ?? toMin(a.startTime))
    .filter((v): v is number => v !== null);
  if (ends.length === 0) return { start: '09:00', end: '11:00' };
  const startMin = Math.min(Math.max(...ends) + 30, 21 * 60);
  const endMin = Math.min(startMin + 120, 23 * 60 + 30);
  return { start: fmt(startMin), end: fmt(endMin) };
}

/** Sheet thêm địa điểm trực tiếp vào một ngày trong lịch trình — giống AddActivityModal của web */
export default function AddActivitySheet({
  overview,
  day,
  provinceCodes,
  onClose,
  onSaved,
}: {
  overview: ItineraryOverview;
  day: ItineraryOverviewDay | null;
  provinceCodes: string[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [start, setStart] = useState('09:00');
  const [end, setEnd] = useState('11:00');
  const [keyword, setKeyword] = useState('');
  const [province, setProvince] = useState<string | null>(null);
  const [provinces, setProvinces] = useState<ReferenceItem[]>([]);
  const [provinceError, setProvinceError] = useState('');
  const [results, setResults] = useState<PlaceSummary[]>([]);
  const [picked, setPicked] = useState<PlaceSummary | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!day) return;
    const slot = suggestNextSlot(day);
    setStart(slot.start);
    setEnd(slot.end);
    setKeyword('');
    setPicked(null);
    setSaveError('');
  }, [day]);

  const usedIds = useMemo(
    () => new Set(overview.days.flatMap((d) => d.activities.map((a) => a.placeId))),
    [overview],
  );

  useEffect(() => {
    if (!day) return;
    let active = true;
    referenceApi
      .provinces()
      .then((list) => {
        if (!active) return;
        const destination = overview.destination.trim().toLocaleLowerCase('vi');
        const matched = list.find(
          (p) =>
            p.name.trim().toLocaleLowerCase('vi') === destination ||
            p.code.toLowerCase() === destination,
        );
        const allowed = provinceCodes.length
          ? list.filter((item) => provinceCodes.includes(item.code))
          : matched ? [matched] : [];
        setProvinces(allowed);
        setProvince(allowed[0]?.code ?? null);
        setProvinceError(allowed.length ? '' : 'Không xác định được mã tỉnh/thành của chuyến đi.');
      })
      .catch((e) => active && setProvinceError(errorMessage(e)));
    return () => {
      active = false;
    };
  }, [day, overview.destination, provinceCodes]);

  useEffect(() => {
    if (!day || !province) return;
    let active = true;
    setSearchLoading(true);
    setResults([]);
    setSearchError('');
    const timer = setTimeout(() => {
      placesApi
        .list({ province, keyword: keyword.trim(), page: 0, size: 60 })
        .then((res) => {
          if (active) setResults(res.items.filter((p) => !usedIds.has(p.id)));
        })
        .catch((e) => active && setSearchError(errorMessage(e)))
        .finally(() => active && setSearchLoading(false));
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [day, province, keyword, usedIds]);

  const save = async () => {
    if (!day) return;
    setSaveError('');
    if (!picked) {
      setSaveError('Vui lòng chọn một địa điểm để thêm vào ngày.');
      return;
    }
    if (!validTime(start) || !validTime(end)) {
      setSaveError('Giờ phải theo định dạng HH:mm (vd. 09:30).');
      return;
    }
    if (start >= end) {
      setSaveError('Giờ kết thúc phải sau giờ bắt đầu.');
      return;
    }
    setSaving(true);
    try {
      await tripFlowApi.addItem(day.dayId, {
        placeId: picked.id,
        startTime: `${start}:00`,
        endTime: `${end}:00`,
      });
      onSaved();
    } catch (e) {
      setSaveError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Sheet
      visible={day !== null}
      onClose={() => !saving && onClose()}
      title={day ? `Thêm địa điểm · Ngày ${day.dayNumber}` : 'Thêm địa điểm'}
      footer={
        <Button
          title={saving ? 'Đang thêm...' : `Thêm vào Ngày ${day?.dayNumber ?? ''}`}
          icon="add"
          loading={saving}
          disabled={!picked || saving}
          onPress={() => void save()}
        />
      }
    >
      {day ? (
        <View className="gap-3.5 pb-2">
          <Text className="text-[12px] text-[#61757A]">
            {formatDate(day.visitDate)} · {overview.destination}
          </Text>

          <View className="flex-row items-center rounded-2xl border border-[#DBE7E9] bg-[#F8FBFB] px-3">
            <Icon name="search" size={19} color="#61757A" />
            <TextInput
              value={keyword}
              onChangeText={setKeyword}
              placeholder={`Tìm địa điểm tại ${overview.destination}...`}
              placeholderTextColor="#93A7B1"
              style={{ flex: 1, height: 44, marginLeft: 8, fontSize: 13.5, color: colors.ink }}
            />
          </View>

          {provinces.length > 1 ? (
            <ChoiceChips items={provinces} selected={province ? [province] : []} onSelect={(code) => {
              setProvince(code);
              setPicked(null);
            }} />
          ) : null}
          {provinceError ? <Notice tone="danger">{provinceError}</Notice> : null}
          {searchError ? <Notice tone="danger">{searchError}</Notice> : null}

          {searchLoading ? (
            <View className="items-center py-6">
              <ActivityIndicator color={colors.primary} />
            </View>
          ) : results.length === 0 ? (
            <Text className="py-4 text-center text-[12.5px] text-[#61757A]">
              Không tìm thấy địa điểm khác. Thử nhập từ khóa khác.
            </Text>
          ) : (
            <View className="gap-2">
              {results.slice(0, 20).map((place) => {
                const selected = picked?.id === place.id;
                return (
                  <Pressable
                    key={place.id}
                    onPress={() => setPicked(place)}
                    className={`flex-row items-center gap-2.5 rounded-2xl border p-3 ${
                      selected ? 'border-[#0891B2] bg-[#ECF7F9]' : 'border-[#E5EDED] bg-white'
                    }`}
                  >
                    <View className="min-w-0 flex-1">
                      <Text numberOfLines={1} className="text-[13.5px] font-bold text-[#163142]">
                        {place.name}
                      </Text>
                      <Text numberOfLines={1} className="mt-0.5 text-[11.5px] text-[#61757A]">
                        {place.address || overview.destination}
                      </Text>
                    </View>
                    <Icon
                      name={selected ? 'check-circle' : 'radio-button-unchecked'}
                      size={20}
                      color={colors.primary}
                    />
                  </Pressable>
                );
              })}
            </View>
          )}

          <View className="flex-row gap-3">
            <View className="flex-1">
              <Text className="mb-1 text-[12px] font-semibold text-[#557080]">Giờ bắt đầu</Text>
              <TextInput
                value={start}
                onChangeText={(t) => setStart(normalizeTime(t))}
                keyboardType="number-pad"
                placeholder="HH:mm"
                placeholderTextColor="#93A7B1"
                maxLength={5}
                style={{
                  height: 48,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: colors.line,
                  backgroundColor: colors.field,
                  textAlign: 'center',
                  fontSize: 17,
                  fontWeight: '800',
                  color: colors.ink,
                }}
              />
            </View>
            <View className="flex-1">
              <Text className="mb-1 text-[12px] font-semibold text-[#557080]">Giờ kết thúc</Text>
              <TextInput
                value={end}
                onChangeText={(t) => setEnd(normalizeTime(t))}
                keyboardType="number-pad"
                placeholder="HH:mm"
                placeholderTextColor="#93A7B1"
                maxLength={5}
                style={{
                  height: 48,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: colors.line,
                  backgroundColor: colors.field,
                  textAlign: 'center',
                  fontSize: 17,
                  fontWeight: '800',
                  color: colors.ink,
                }}
              />
            </View>
          </View>

          {saveError ? <Notice tone="danger">{saveError}</Notice> : null}
        </View>
      ) : null}
    </Sheet>
  );
}
