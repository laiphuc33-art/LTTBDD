import { useState } from 'react';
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
};

export function CafeList({
  cafes,
  onOpen,
  header,
  emptyMessage = 'Chưa có quán cà phê yêu thích.',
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

  const [cafes, setCafes] = useState<Cafe[]>(CAFES);
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState('');

  // ==============================
  // 3. LAY DU LIEU TU API
  // ==============================

  async function loadFromApi() {
    setLoading(true);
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
      setApiMessage('Đã tải dữ liệu từ API.');

    } catch {
      setApiMessage(
        'Không kết nối được API. Vẫn sử dụng dữ liệu có sẵn.'
      );
    } finally {
      setLoading(false);
    }
  }

  // ==============================
  // 4. TIM KIEM VA LOC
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
  // 5. SAP XEP
  // ==============================

  if (sortBy === 'rating') {
    filteredCafes.sort((a, b) => b.rating - a.rating);
  }

  if (sortBy === 'name') {
    filteredCafes.sort((a, b) =>
      a.name.localeCompare(b.name, 'vi')
    );
  }

  // ==============================
  // 6. GIAO DIEN PHIA TREN
  // ==============================

  const header = (
    <View style={styles.header}>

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
            disabled={loading}
            onPress={loadFromApi}
            style={[
              styles.apiButton,
              loading && { opacity: 0.6 },
            ]}
          >
            <Text style={styles.activeText}>
              {loading ? 'Đang tải...' : 'Tải dữ liệu từ API'}
            </Text>
          </Pressable>

          {apiMessage !== '' && (
            <Text style={styles.apiMessage}>
              {apiMessage}
            </Text>
          )}

        </View>
      )}

      {/* So luong ket qua */}
      <Text style={styles.count}>
        Tìm thấy {filteredCafes.length} quán cà phê
      </Text>

    </View>
  );

  // ==============================
  // 7. HIEN THI DANH SACH
  // ==============================

  return (
    <CafeList
      cafes={filteredCafes}
      header={header}
      emptyMessage="Không tìm thấy quán cà phê phù hợp."
      onOpen={(id) =>
        navigation.navigate('Detail', { cafeId: id })
      }
    />
  );
}

// ==============================
// 8. DINH DANG GIAO DIEN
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
    alignItems: 'flex-start',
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

});