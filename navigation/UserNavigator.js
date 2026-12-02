import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import UserHomeScreen from "../screens/UserHomeScreen";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import StackNavigator from "./StackNavigator";
import CatalogoScreen from "../screens/CatalogoScreen";
import VentasStack from "./VentasStack";
import MontacargaStack from "./MontacargaStack";
import PrioridadesScreen from "../screens/PrioridadesScreen";
import Camara from "../screens/Camara";
import { useUsuarios } from "../hooks/useUsuarios";

const Tab = createBottomTabNavigator();

const UserNavigator = () => {
  const { usuarioActual } = useUsuarios();
  const rolId = usuarioActual?.roles?.id;

  const isRole4 = rolId === 4; 
  const isAyudante = rolId === 5;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#4F46E5",
        tabBarInactiveTintColor: "#667085",
        headerTitleAlign: "left",
        headerStyle: { backgroundColor: "#4338CA" },
        headerTintColor: "white",
        headerTitleStyle: {
          fontSize: 24,
          fontWeight: "bold",
        },
      }}
    >
      {isRole4 && (
        <Tab.Screen
          name="Pendientes"
          component={MontacargaStack}
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons
                name="elevator-up"
                size={24}
                color={color}
              />
            ),
          }}
        />
      )}

      {isAyudante && (
        <Tab.Screen
          name="Ventas"
          component={VentasStack}
          options={{
            tabBarIcon: ({ color }) => (
              <Feather name="shopping-cart" size={24} color={color} />
            ),
          }}
        />
      )}

      {!isRole4 && !isAyudante && (
        <>
          <Tab.Screen
            name="Almacen"
            component={StackNavigator}
            options={{
              tabBarLabel: "Almacén",
              tabBarIcon: ({ color }) => (
                <Feather name="package" size={24} color={color} />
              ),
            }}
          />

          <Tab.Screen
            name="Ventas"
            component={VentasStack}
            options={{
              tabBarIcon: ({ color }) => (
                <Feather name="shopping-cart" size={24} color={color} />
              ),
            }}
          />

          <Tab.Screen
            name="Prioridades"
            component={PrioridadesScreen}
            options={{
              tabBarIcon: ({ color }) => (
                <Feather name="alert-triangle" size={24} color={color} />
              ),
            }}
          />
        </>
      )}

      <Tab.Screen
        name="Configuracion"
        component={UserHomeScreen}
        options={{
          tabBarLabel: "Configuración",
          tabBarIcon: ({ color }) => (
            <Feather name="settings" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default UserNavigator;
