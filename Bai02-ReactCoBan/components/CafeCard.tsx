import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import type { Cafe } from '../types';

type Props = {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
};

export default function CafeCard({
  cafe,
  liked,
  onToggleLike,
}: Props) {
  return (
    <View style={styles.card}>

      {/* Bieu tuong quan ca phe */}
      <View
        style={[
          styles.imageBox,
          { backgroundColor: cafe.color },
        ]}
      >
        <Text style={styles.image}>
          {cafe.icon}
        </Text>
      </View>

      {/* Thong tin quan */}
      <View style={styles.info}>

        <Text style={styles.name}>
          {cafe.name}
        </Text>

        <Text style={styles.address}>
          📍 {cafe.address}
        </Text>

        <View style={styles.ratingBox}>
          <Text style={styles.rating}>
            ★ {cafe.rating.toFixed(1)}
          </Text>
        </View>

      </View>

      {/* Nut yeu thich */}
      <Pressable
        onPress={onToggleLike}
        accessibilityRole="button"
        accessibilityLabel={
          liked ? 'Bỏ yêu thích' : 'Thêm yêu thích'
        }
        style={[
          styles.heartButton,
          liked && styles.heartActive,
        ]}
      >
        <Text
          style={[
            styles.heart,
            { color: liked ? '#DB5B60' : '#A58A75' },
          ]}
        >
          {liked ? '♥' : '♡'}
        </Text>
      </Pressable>

    </View>
  );
}

// Dinh dang giao dien the ca phe
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',

    // Tao hieu ung do bong
    shadowColor: '#6B4A35',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },

  imageBox: {
    width: 76,
    height: 88,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    fontSize: 36,
  },

  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#35251E',
    marginBottom: 6,
  },

  address: {
    fontSize: 12,
    color: '#8A786B',
    marginBottom: 8,
  },

  ratingBox: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF1D7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },

  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: '#A66A22',
  },

  heartButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F7F0E8',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heartActive: {
    backgroundColor: '#FCE6E3',
  },

  heart: {
    fontSize: 26,
  },
});