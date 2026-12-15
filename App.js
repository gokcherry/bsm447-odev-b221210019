import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListeScreen from './src/screens/ListeScreen';
import DetayScreen from './src/screens/DetayScreen';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';
import { KayitProvider, useKayitlar } from './src/KayitContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  const { kayitlar } = useKayitlar();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#FF5A5F' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '800', fontSize: 20 },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Liste') {
            iconName = focused ? 'car-sport' : 'car-sport-outline';
          } else if (route.name === 'Kaydedilenler') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF5A5F',
        tabBarInactiveTintColor: '#8D99AE',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 2,
          borderTopColor: '#FFE08A',
          height: 66,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
          marginBottom: 4,
        },
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{
          title: '🏁 Yarış Oyunları',
          tabBarLabel: 'Oyunlar',
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{
          title: '⭐ Kaydedilenler',
          tabBarLabel: 'Kaydedilenler',
          // Ek kural 10: Kaydedilenler sekmesinde kayıt sayısı rozeti
          tabBarBadge: kayitlar.length > 0 ? kayitlar.length : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#FFD166',
            color: '#1D3557',
            fontWeight: '800',
          },
        }}
      />
    </Tab.Navigator>
  );
}

// Stack: sekmeler altta, Detay onların üstünde açılır
export default function App() {
  return (
    <KayitProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#FF5A5F' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 18 },
          }}
        >
          <Stack.Screen
            name="Sekmeler"
            component={Sekmeler}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Detay"
            component={DetayScreen}
            options={({ route }) => ({ title: route.params.oyun.title })}
          />
        </Stack.Navigator>
        <StatusBar style="light" />
      </NavigationContainer>
    </KayitProvider>
  );
}
