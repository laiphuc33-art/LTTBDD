import { useState, useEffect, useRef } from 'react';
import type { ReactElement } from 'react';

import {
  FlatList,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Platform,
  useWindowDimensions,
} from 'react-native';

import CafeCard from '../components/CafeCard';
import FeaturedCarousel from '../components/FeaturedCarousel';
import ProgressBar from '../components/ProgressBar';
import SkeletonCard from '../components/SkeletonCard';

import { fetchCafesPage } from '../services/api';
import { CAFES, TAGS } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { Cafe, TabScreenProps } from '../types';

// Cac kieu sap xep
type SortMode = 'default' | 'rating' | 'name';

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: 'default', label: 'Mặc định' },
  { value: 'rating', label: 'Điểm cao nhất' },
  { value: 'name', label: 'A - Z' },
];

// ==============================
// 1. COMPONENT DANH SACH
// ==============================

type CafeListProps = {
  cafes: Cafe[];
  onOpen: (id: string) => void;
  header?: ReactElement;
  emptyMessage?: string;
  refreshing?: boolean;
  onRefresh?: () => void;
};

export function CafeList({
  cafes,
  onOpen,
  header,
  emptyMessage = 'Chưa có quán cà phê yêu thích.',
  refreshing = false,
  onRefresh,
}: CafeListProps) {

  const { likedIds, toggleLike } = useFavorites();
  const { width } = useWindowDimensions();

  const wide = width >= 600;

  return (
    <FlatList
      key={wide ? 'two-columns' : 'one-column'}
      style={styles.screen}
      contentContainerStyle={styles.container}

      data={cafes}

      keyExtractor={(item) => item.id}

      extraData={likedIds}

      numColumns={wide ? 2 : 1}

      columnWrapperStyle={
        wide ? styles.row : undefined
      }

      ListHeaderComponent={header}

      ListEmptyComponent={
        <Text style={styles.empty}>
          {emptyMessage}
        </Text>
      }

      ItemSeparatorComponent={() => (
        <View style={styles.separator} />
      )}

      refreshing={refreshing}
      onRefresh={onRefresh}

      keyboardShouldPersistTaps="handled"

      showsVerticalScrollIndicator={false}

      renderItem={({ item }) => (
        <CafeCard
          cafe={item}
          liked={likedIds.includes(item.id)}
          onToggleLike={() => toggleLike(item.id)}
          onPress={() => onOpen(item.id)}
          style={{ width: wide ? '48%' : '100%' }}
        />
      )}
    />
  );
}

// ==============================
// 2. MAN HINH KHAM PHA
// ==============================

export default function HomeScreen({
  navigation,
}: TabScreenProps<'Home'>) {

  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const [sortBy, setSortBy] =
    useState<SortMode>('default');

  const [cafes, setCafes] = useState<Cafe[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [progress, setProgress] = useState(0);
  const [apiMessage, setApiMessage] = useState('');

  // Ngan nhieu yeu cau tai cung luc
  const busy = useRef(false);

  // ==============================
  // 3. TAI DU LIEU THEO TUNG TRANG
  // ==============================

  async function load(refresh = false) {

    if (busy.current) return;

    busy.current = true;

    setIsLoading(true);
    setRefreshing(refresh);
    setLoading(!refresh);
    setProgress(0);
    setApiMessage('');

    if (!refresh) {
      setCafes([]);
    }

    try {

      let page = 1;
      let totalPages = 1;

      let allCafes: Cafe[] = [];

      do {

        const result = await fetchCafesPage(page);

        totalPages = result.totalPages;

        // Noi du lieu moi vao danh sach
        allCafes = [...allCafes, ...result.items];

        setCafes(allCafes);

        // Cap nhat tien do
        setProgress(
          totalPages > 0 ? page / totalPages : 1
        );

        // An khung cho khi trang dau da tai xong
        setLoading(false);

        page++;

      } while (page <= totalPages);

      setProgress(1);

      // Cho thanh tien do chay het 100%
      await new Promise<void>((resolve) =>
        setTimeout(resolve, 400)
      );

    } catch {

      setCafes(CAFES);

      setApiMessage(
        'Không thể tải dữ liệu. Sử dụng dữ liệu có sẵn.'
      );

    } finally {

      setLoading(false);
      setRefreshing(false);
      setIsLoading(false);

      busy.current = false;

    }
  }

  // Tu dong tai khi mo man hinh
  useEffect(() => {
    void load();
  }, []);

  // ==============================
  // 4. LAY DU LIEU TU API BAI 5
  // ==============================

  async function loadFromApi() {

    if (busy.current) return;

    busy.current = true;

    setIsLoading(true);
    setProgress(0);
    setApiMessage('');

    try {

      const response = await fetch(
        'http://localhost:3001/cafes'
      );

      if (!response.ok) {
        throw new Error('Không thể tải dữ liệu');
      }

      const data: Cafe[] = await response.json();

      if (!Array.isArray(data)) {
        throw new Error('Dữ liệu không hợp lệ');
      }

      setCafes(data);
      setProgress(1);

      setApiMessage('Đã tải dữ liệu từ API.');

      await new Promise<void>((resolve) =>
        setTimeout(resolve, 400)
      );

    } catch {

      setApiMessage(
        'Không kết nối được API. Vẫn sử dụng dữ liệu hiện tại.'
      );

    } finally {

      setIsLoading(false);
      busy.current = false;

    }
  }

  // ==============================
  // 5. TIM KIEM VA LOC
  // ==============================

  const keyword = search.trim().toLowerCase();

  const filteredCafes = cafes.filter((cafe) => {

    const matchSearch =
      cafe.name.toLowerCase().includes(keyword) ||
      cafe.address.toLowerCase().includes(keyword);

    const matchTag =
      selectedTag === '' ||
      cafe.tags.includes(selectedTag);

    return matchSearch && matchTag;

  });

  // ==============================
  // 6. SAP XEP DANH SACH
  // ==============================

  if (sortBy === 'rating') {

    filteredCafes.sort(
      (a, b) => b.rating - a.rating
    );

  }

  if (sortBy === 'name') {

    filteredCafes.sort((a, b) =>
      a.name.localeCompare(b.name, 'vi')
    );

  }

  // ==============================
  // 7. CHON 4 QUAN NOI BAT
  // ==============================

  const featured = [...cafes]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  // ==============================
  // 8. HIEN THI KHUNG CHO
  // ==============================

  if (loading) {

    return (
      <View style={styles.loadingContainer}>

        <Text style={styles.loadingText}>
          Đang tải danh sách quán cà phê...
        </Text>

        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />

      </View>
    );

  }

  // ==============================
  // 9. GIAO DIEN PHIA TREN
  // ==============================

  const header = (
    <View style={styles.header}>

      {/* Thanh tien do */}
      {isLoading && (
        <View style={styles.progressBox}>

          <Text style={styles.progressText}>
            Đang tải dữ liệu: {Math.round(progress * 100)}%
          </Text>

          <ProgressBar value={progress} />

        </View>
      )}

      {/* Danh sach quan noi bat */}
      {featured.length > 0 && (
        <View style={styles.featuredBox}>

          <Text style={styles.featuredTitle}>
            Quán cà phê nổi bật
          </Text>

          <FeaturedCarousel items={featured} />

        </View>
      )}

      {/* Thanh tim kiem */}
      <View style={styles.searchBox}>

        <Text style={styles.searchIcon}>⌕</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Tìm quán cà phê..."
          placeholderTextColor={colors.muted}
          value={search}
          onChangeText={setSearch}
        />

        {search !== '' && (
          <Pressable onPress={() => setSearch('')}>
            <Text style={styles.clearButton}>✕</Text>
          </Pressable>
        )}

      </View>

      {/* Bo loc tien ich */}
      <Text style={styles.label}>Tiện ích</Text>

      <View style={styles.chips}>

        {['', ...TAGS].map((tag) => (
          <Pressable
            key={tag}
            onPress={() => setSelectedTag(tag)}
            style={[
              styles.chip,
              selectedTag === tag && styles.activeChip,
            ]}
          >
            <Text style={[
              styles.chipText,
              selectedTag === tag && styles.activeText,
            ]}>
              {tag === '' ? 'Tất cả' : tag}
            </Text>
          </Pressable>
        ))}

      </View>

      {/* Sap xep danh sach */}
      <Text style={styles.label}>Sắp xếp</Text>

      <View style={styles.chips}>

        {SORT_OPTIONS.map((option) => (
          <Pressable
            key={option.value}
            onPress={() => setSortBy(option.value)}
            style={[
              styles.chip,
              sortBy === option.value && styles.activeChip,
            ]}
          >
            <Text style={[
              styles.chipText,
              sortBy === option.value && styles.activeText,
            ]}>
              {option.label}
            </Text>
          </Pressable>
        ))}

      </View>

      {/* Thu nghiem API tren laptop */}
      {Platform.OS === 'web' && (
        <View style={styles.apiBox}>

          <Pressable
            disabled={isLoading}
            onPress={loadFromApi}
            style={[
              styles.apiButton,
              isLoading && { opacity: 0.6 },
            ]}
          >
            <Text style={styles.activeText}>
              Tải dữ liệu từ API
            </Text>
          </Pressable>

          <Pressable
            disabled={isLoading}
            onPress={() => load(true)}
            style={[
              styles.apiButton,
              isLoading && { opacity: 0.6 },
            ]}
          >
            <Text style={styles.activeText}>
              Tải lại theo trang
            </Text>
          </Pressable>

        </View>
      )}

      {apiMessage !== '' && (
        <Text style={styles.apiMessage}>
          {apiMessage}
        </Text>
      )}

      {/* So luong ket qua */}
      <Text style={styles.count}>
        Tìm thấy {filteredCafes.length} quán cà phê
      </Text>

    </View>
  );

  // ==============================
  // 10. HIEN THI DANH SACH
  // ==============================

  return (
    <CafeList
      cafes={filteredCafes}
      header={header}

      refreshing={refreshing}
      onRefresh={() => load(true)}

      emptyMessage="Không tìm thấy quán cà phê phù hợp."

      onOpen={(id) =>
        navigation.navigate('Detail', { cafeId: id })
      }
    />
  );
}

// ==============================
// 11. DINH DANG GIAO DIEN
// ==============================

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  container: {
    padding: space.lg,
    flexGrow: 1,
  },

  row: {
    justifyContent: 'space-between',
  },

  separator: {
    height: space.lg,
  },

  header: {
    marginBottom: space.lg,
  },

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

  searchIcon: {
    fontSize: 26,
    color: colors.primary,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },

  clearButton: {
    color: colors.muted,
    fontSize: 18,
    padding: 8,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginTop: 18,
    marginBottom: 10,
  },

  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  chip: {
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
  },

  activeChip: {
    backgroundColor: colors.primary,
  },

  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text,
  },

  activeText: {
    color: colors.white,
    fontWeight: '600',
  },

  count: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 20,
  },

  empty: {
    color: colors.muted,
    textAlign: 'center',
    fontSize: 16,
    marginTop: 40,
  },

  apiBox: {
    marginTop: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  apiButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  apiMessage: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 8,
  },

  // Giao dien moi cua bai 6

  loadingContainer: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: space.lg,
    gap: 14,
  },

  loadingText: {
    fontSize: 15,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: 10,
  },

  progressBox: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 14,
    marginBottom: 16,
  },

  progressText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 10,
  },

  featuredBox: {
    marginBottom: 20,
  },

  featuredTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },

});