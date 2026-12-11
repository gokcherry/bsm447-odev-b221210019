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
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Liste') {
            iconName = focused ? 'car-sport' : 'car-sport-outline';
          } else if (route.name === 'Kaydedilenler') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{ title: 'Yarış Oyunları' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{
          // Ek kural 10: Kaydedilenler sekmesinde kayıt sayısı rozeti
          tabBarBadge: kayitlar.length > 0 ? kayitlar.length : undefined,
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
        <Stack.Navigator>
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
        <StatusBar style="auto" />
      </NavigationContainer>
    </KayitProvider>
  );
}
