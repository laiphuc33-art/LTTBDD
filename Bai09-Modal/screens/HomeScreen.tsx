import { useMemo, useState } from 'react';
import ActionSheet from '../components/ActionSheet';
import { useToast } from '../context/ToastContext';
import { useFavorites } from '../context/FavoritesContext';
import { Platform, Share, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import CafeList from '../components/CafeList';
import Chip from '../components/Chip';
import FeaturedCarousel from '../components/FeaturedCarousel';
import ProgressBar from '../components/ProgressBar';
import SkeletonCard from '../components/SkeletonCard';
import { useLocation } from '../context/LocationContext';
import { TAGS } from '../data/cafes';
import useCafes from '../hooks/useCafes';
import { colors, radius, space } from '../theme';
import type { CafeWithDistance, TabScreenProps } from '../types';
import { distanceKm } from '../utils/distance';

const SORT_OPTIONS = [
  { value: 'default', label: 'Mặc định' },
  { value: 'rating', label: 'Điểm cao nhất' },
  { value: 'name', label: 'A - Z' },
  { value: 'near', label: 'Gần tôi' },
] as const;
type SortMode = (typeof SORT_OPTIONS)[number]['value'];

export default function HomeScreen({ navigation }: TabScreenProps<'Home'>) {
  const [selected, setSelected] = useState<CafeWithDistance | null>(null);
  const { likedIds, toggleLike } = useFavorites();
  const show = useToast();

  async function shareCafe(cafe: CafeWithDistance) {
    const message =
      cafe.name +
      ' · ' +
      cafe.address +
      '\nhttps://www.google.com/maps/search/?api=1&query=' +
      cafe.lat +
      ',' +
      cafe.lng;
    try {
      if (Platform.OS !== 'web') {
        await Share.share({ message });
      } else if (navigator.share) {
        await navigator.share({ text: message });
      } else {
        await navigator.clipboard.writeText(message);
        show('Đã sao chép thông tin quán và đường dẫn bản đồ.');
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      if (Platform.OS === 'web') window.prompt('Sao chép thông tin quán', message);
      else show('Không thể chia sẻ lúc này.');
    }
  }

  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('default');
  const { cafes, progress, loading, message, source, reload } = useCafes();
  const { coords, status } = useLocation();
  const openCafe = (cafeId: string) => navigation.navigate('Detail', { cafeId });

  // Bài 7. Chỉ tính lại khoảng cách khi vị trí hoặc dữ liệu thay đổi.
  const withDistance = useMemo(
    () =>
      cafes.map((cafe): CafeWithDistance => ({
        ...cafe,
        km: coords ? distanceKm(coords, cafe) : null,
      })),
    [cafes, coords],
  );

  const keyword = search.trim().toLowerCase();
  const visible = withDistance.filter((cafe) => {
    const matchText =
      cafe.name.toLowerCase().includes(keyword) || cafe.address.toLowerCase().includes(keyword);
    return matchText && (!selectedTag || cafe.tags.includes(selectedTag));
  });

  // filter tạo mảng mới, nên sort không đổi thứ tự dữ liệu gốc.
  if (sortBy === 'rating') visible.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'name') visible.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  if (sortBy === 'near' && coords) {
    visible.sort((a, b) => (a.km ?? Infinity) - (b.km ?? Infinity));
  }

  const featured = useMemo(() => [...cafes].sort((a, b) => b.rating - a.rating).slice(0, 4), [cafes]);

  if (loading && !cafes.length) {
    return (
      <View style={styles.loading}>
        {[1, 2, 3, 4].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </View>
    );
  }

  const header = (
    <View style={styles.header}>
      {loading && source === 'pages' && (
        <View>
          <Text style={styles.note}>Đang tải danh sách · {Math.round(progress * 100)}%</Text>
          <ProgressBar value={progress} />
        </View>
      )}
      <FeaturedCarousel items={featured} onOpen={openCafe} />
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm quán cà phê..."
          placeholderTextColor={colors.muted}
          value={search}
          onChangeText={setSearch}
        />
        {!!search && (
          <Pressable
            onPress={() => setSearch('')}
            accessibilityRole="button"
            accessibilityLabel="Xóa tìm kiếm"
          >
            <Text style={styles.clear}>✕</Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.label}>Tiện ích</Text>
      <View style={styles.row}>
        {['', ...TAGS].map((tag) => (
          <Chip
            key={tag}
            label={tag || 'Tất cả'}
            active={selectedTag === tag}
            onPress={() => setSelectedTag(tag)}
          />
        ))}
      </View>

      <Text style={styles.label}>Sắp xếp</Text>
      <View style={styles.row}>
        {SORT_OPTIONS.map((option) => {
          if (option.value === 'near' && !coords) return null;
          return (
            <Chip
              key={option.value}
              label={option.label}
              active={sortBy === option.value}
              onPress={() => setSortBy(option.value)}
            />
          );
        })}
      </View>
      {!coords && (
        <Pressable onPress={() => navigation.navigate('Map')} accessibilityRole="button">
          <Text style={styles.note}>
            {status === 'loading'
              ? 'Đang xác định vị trí…'
              : 'Mở Bản đồ để bật định vị và sắp xếp theo khoảng cách ›'}
          </Text>
        </Pressable>
      )}

      {Platform.OS === 'web' && (
        <View style={[styles.row, { marginTop: space.lg }]}>
          <Pressable
            disabled={loading}
            onPress={() => reload('api')}
            accessibilityRole="button"
            style={[styles.button, loading && styles.disabled]}
          >
            <Text style={styles.buttonText}>
              {loading && source === 'api' ? 'Đang tải…' : 'Tải dữ liệu từ API'}
            </Text>
          </Pressable>
          <Pressable
            disabled={loading}
            onPress={() => reload('pages')}
            accessibilityRole="button"
            style={[styles.button, { backgroundColor: colors.card }, loading && styles.disabled]}
          >
            <Text style={[styles.buttonText, { color: colors.text }]}>Tải lại theo trang</Text>
          </Pressable>
        </View>
      )}
      {!!message && <Text style={styles.note}>{message}</Text>}
      <Text style={styles.note}>Tìm thấy {visible.length} quán cà phê</Text>
      <Text style={styles.tip}>Nhấn giữ thẻ hoặc chọn ••• để mở menu.</Text>
    </View>
  );

  return (
    <>
      <CafeList
        onHold={setSelected}
        cafes={visible}
        header={header}
        onOpen={openCafe}
        emptyMessage="Không tìm thấy quán cà phê phù hợp."
        refreshing={loading && progress === 0}
        onRefresh={() => reload('pages')}
      />
      <ActionSheet
        visible={!!selected}
        title={selected?.name ?? ''}
        onClose={() => setSelected(null)}
        actions={
          selected
            ? [
                { label: 'Xem chi tiết', onPress: () => openCafe(selected.id) },
                {
                  label: 'Đặt bàn',
                  onPress: () => navigation.navigate('Booking', { cafeId: selected.id }),
                },
                {
                  label: likedIds.includes(selected.id) ? 'Bỏ yêu thích' : 'Thêm vào yêu thích',
                  onPress: () => toggleLike(selected.id),
                },
                { label: 'Chia sẻ', onPress: () => shareCafe(selected) },
              ]
            : []
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, backgroundColor: colors.bg, padding: space.lg },
  header: { marginBottom: space.lg },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    height: 52,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  searchIcon: { fontSize: 26, color: colors.primary, marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: colors.text },
  clear: { color: colors.muted, fontSize: 18, padding: 8 },
  label: { fontSize: 15, fontWeight: '700', color: colors.text, marginTop: 18, marginBottom: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  tip: { fontSize: 13, color: colors.muted, marginTop: 5 },
  note: { color: colors.text, fontSize: 14, marginTop: 14, lineHeight: 20 },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  buttonText: { color: colors.white, fontWeight: '600' },
  disabled: { opacity: 0.6 },
});
