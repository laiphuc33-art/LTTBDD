import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import BookingScreen from '../screens/BookingScreen';
import DetailScreen from '../screens/DetailScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../theme';
import type { RootStackParamList, TabParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Bốn màn hình chính ở thanh điều hướng phía dưới
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700' },
        tabBarStyle: { backgroundColor: colors.card },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{
        title: 'Cà phê gần tôi', tabBarLabel: 'Khám phá',
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 23 }}>☕</Text>,
      }} />
      <Tab.Screen name="Map" component={MapScreen} options={{
        title: 'Bản đồ',
        tabBarIcon: () => <Text style={{ fontSize: 21 }}>📍</Text>,
      }} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{
        title: 'Yêu thích',
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 24 }}>♥</Text>,
      }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{
        title: 'Thông tin cá nhân', tabBarLabel: 'Tôi',
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 23 }}>👤</Text>,
      }} />
    </Tab.Navigator>
  );
}

// Stack điều hướng từ danh sách đến chi tiết và quay lại
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700' },
      }}>
        <Stack.Screen name="Tabs" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết quán' }} />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt bàn' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
