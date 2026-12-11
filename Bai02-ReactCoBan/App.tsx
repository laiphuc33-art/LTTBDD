import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';

import CafeCard from './components/CafeCard';
import type { Cafe } from './types';

// ==============================
// 1. DU LIEU QUAN CA PHE
// ==============================

const CAFES: Cafe[] = [
  {
    id: '1',
    name: 'Hoa Sen Coffee',
    address: '12 Đường Sen',
    rating: 4.6,
    icon: '☕',
    color: '#EAD6BD',
  },
  {
    id: '2',
    name: 'Góc Phố',
    address: '34 Đường Phố',
    rating: 4.2,
    icon: '🥐',
    color: '#E4D8C7',
  },
  {
    id: '3',
    name: 'Mộc Cà Phê',
    address: '5 Hẻm Mộc',
    rating: 4.8,
    icon: '🪴',
    color: '#DCE3CF',
  },
];

export default function App() {

  // ==============================
  // 2. KHAI BAO STATE
  // ==============================

  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [onlyLiked, setOnlyLiked] = useState(false);

  // ==============================
  // 3. XU LY YEU THICH
  // ==============================

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  }

  // ==============================
  // 4. TIM KIEM VA LOC DU LIEU
  // ==============================

  const keyword = search.trim().toLowerCase();

  const filteredCafes = CAFES.filter((cafe) => {

    const matchSearch =
      cafe.name.toLowerCase().includes(keyword) ||
      cafe.address.toLowerCase().includes(keyword);

    const matchLiked =
      !onlyLiked || likedIds.includes(cafe.id);

    return matchSearch && matchLiked;
  });

  // ==============================
  // 5. GIAO DIEN
  // ==============================

  return (
    <View style={styles.screen}>

      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.welcome}>
            GOOD COFFEE, GOOD DAY
          </Text>

          <Text style={styles.title}>
            Cà phê gần tôi ☕
          </Text>

          <Text style={styles.subtitle}>
            Tìm một chút bình yên hôm nay.
          </Text>

          {/* THONG KE */}
          <View style={styles.stats}>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>☕</Text>

              <Text style={styles.statNumber}>
                {String(CAFES.length).padStart(2, '0')}
              </Text>

              <Text style={styles.statLabel}>
                Quán cà phê
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>❤️</Text>

              <Text style={styles.statNumber}>
                {String(likedIds.length).padStart(2, '0')}
              </Text>

              <Text style={styles.statLabel}>
                Đã yêu thích
              </Text>
            </View>

          </View>

        </View>

        {/* NOI DUNG CHINH */}
        <View style={styles.body}>

          {/* THANH TIM KIEM */}
          <View style={styles.searchBox}>

            <Text style={styles.searchIcon}>🔍</Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Tìm quán cà phê..."
              placeholderTextColor="#A6988C"
              value={search}
              onChangeText={setSearch}
              autoCorrect={false}
            />

            {search !== '' && (
              <Pressable
                onPress={() => setSearch('')}
                accessibilityLabel="Xóa tìm kiếm"
              >
                <Text style={styles.clearButton}>✕</Text>
              </Pressable>
            )}

          </View>

          {/* BO LOC */}
          <View style={styles.filters}>

            <Pressable
              onPress={() => setOnlyLiked(false)}
              style={[
                styles.filterButton,
                !onlyLiked && styles.activeFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  !onlyLiked && styles.activeFilterText,
                ]}
              >
                Tất cả quán
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setOnlyLiked(true)}
              style={[
                styles.filterButton,
                onlyLiked && styles.activeFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  onlyLiked && styles.activeFilterText,
                ]}
              >
                ♥ Yêu thích
              </Text>
            </Pressable>

          </View>

          {/* TIEU DE DANH SACH */}
          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              {onlyLiked ? 'Quán yêu thích' : 'Khám phá quán'}
            </Text>

            <Text style={styles.sectionCount}>
              {filteredCafes.length} địa điểm
            </Text>

          </View>

          {/* DANH SACH QUAN CA PHE */}
          {filteredCafes.map((cafe) => (
            <CafeCard
              key={cafe.id}
              cafe={cafe}
              liked={likedIds.includes(cafe.id)}
              onToggleLike={() => toggleLike(cafe.id)}
            />
          ))}

          {/* THONG BAO KHI KHONG CO DU LIEU */}
          {filteredCafes.length === 0 && (
            <View style={styles.emptyBox}>

              <Text style={styles.emptyIcon}>☕</Text>

              <Text style={styles.emptyTitle}>
                {onlyLiked && likedIds.length === 0
                  ? 'Chưa có quán yêu thích'
                  : 'Không tìm thấy quán'}
              </Text>

              <Text style={styles.emptyText}>
                {onlyLiked && likedIds.length === 0
                  ? 'Hãy thả tim cho quán bạn yêu thích!'
                  : 'Hãy thử tìm bằng từ khóa khác.'}
              </Text>

            </View>
          )}

          {/* FOOTER */}
          <View style={styles.footer}>

            <Text style={styles.footerText}>
              Made with ♡ & Coffee
            </Text>

            <Text style={styles.footerSub}>
              CafeGanToi • React Native
            </Text>

          </View>

        </View>

      </ScrollView>

    </View>
  );
}

// ==============================
// 6. DINH DANG GIAO DIEN
// ==============================

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: '#35251E',
  },

  container: {
    flexGrow: 1,
  },

  header: {
    backgroundColor: '#35251E',
    paddingHorizontal: 22,
    paddingTop: 70,
    paddingBottom: 26,
  },

  welcome: {
    color: '#DDBB94',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: '#DDC7B5',
  },

  stats: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#503B30',
    padding: 16,
    borderRadius: 18,
  },

  statIcon: {
    fontSize: 20,
    marginBottom: 8,
  },

  statNumber: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },

  statLabel: {
    color: '#DDC7B5',
    fontSize: 12,
    marginTop: 4,
  },

  body: {
    flex: 1,
    backgroundColor: '#FAF6EF',
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 30,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFE5DA',
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 54,
  },

  searchIcon: {
    fontSize: 17,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#35251E',
  },

  clearButton: {
    color: '#8A786B',
    fontSize: 18,
    padding: 5,
  },

  filters: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
    marginBottom: 24,
  },

  filterButton: {
    flex: 1,
    backgroundColor: '#EDE4D8',
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
  },

  activeFilter: {
    backgroundColor: '#79513B',
  },

  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#79513B',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#35251E',
  },

  sectionCount: {
    fontSize: 12,
    color: '#94785F',
  },

  emptyBox: {
    alignItems: 'center',
    paddingVertical: 45,
  },

  emptyIcon: {
    fontSize: 48,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#79513B',
  },

  emptyText: {
    fontSize: 13,
    color: '#A58A75',
    textAlign: 'center',
    marginTop: 8,
  },

  footer: {
    alignItems: 'center',
    marginTop: 24,
    paddingVertical: 15,
  },

  footerText: {
    color: '#94785F',
    fontSize: 13,
    fontWeight: '600',
  },

  footerSub: {
    color: '#B5A392',
    fontSize: 11,
    marginTop: 6,
  },

});