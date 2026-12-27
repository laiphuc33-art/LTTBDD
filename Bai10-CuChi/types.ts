import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type Cafe = {
  id: string;
  name: string;
  address: string;
  rating: number;
  price: string;
  tags: string[];
  lat: number;
  lng: number;
  desc: string;
  ratingCounts: [number, number, number, number, number];
};

export type Booking = {
  id: string;
  cafe: Cafe;
  name: string;
  phone: string;
  guests: number;
  when: string; // ISO, đổi về giờ địa phương khi hiển thị
  note: string;
  remind: boolean;
};

export type CafeWithDistance = Cafe & { km?: number | null };

export type TabParamList = {
  Map: undefined;
  Home: undefined;
  Favorites: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  Detail: { cafeId: string };
  Booking: { cafeId: string };
};

export type TabScreenProps<T extends keyof TabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<TabParamList, T>,
    NativeStackScreenProps<RootStackParamList, 'Tabs'>
  >;
