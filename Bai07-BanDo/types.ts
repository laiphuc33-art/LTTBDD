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
  ratingCounts: number;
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
};

export type TabScreenProps<T extends keyof TabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<TabParamList, T>,
    NativeStackScreenProps<RootStackParamList, 'Tabs'>
  >;
