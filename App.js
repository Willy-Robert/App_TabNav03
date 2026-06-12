import { StatusBar } from 'react-native';
import Cardapio from './src/Telas/Cardapio';
import Pedido from './src/Telas/Pedido';
import Perfil from './src/Telas/Perfil';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

function App() {

    const Tab = createBottomTabNavigator();

    return (
        <NavigationContainer>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#ffffff"
            />

            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarActiveTintColor: '#1e6bff',
                    tabBarInactiveTintColor: '#6b7280',
                    tabBarLabelStyle: {
                        fontSize: 12,
                        marginBottom: 4,
                    },
                    tabBarStyle: {
                        backgroundColor: '#ffffff',
                        borderTopColor: '#d1d5db',
                        borderTopWidth: 1,
                        height: 64,
                        paddingTop: 4,
                        elevation: 8,
                        shadowColor: '#000',
                        shadowOpacity: 0.05,
                        shadowOffset: { width: 0, height: -2 },
                        shadowRadius: 8,
                    },
                    tabBarIcon: ({ color }) => {
                        let iconName = 'restaurant-menu';

                        if (route.name === 'Pedido') {
                            iconName = 'receipt';
                        } else if (route.name === 'Perfil') {
                            iconName = 'person';
                        }

                        return <MaterialIcons name={iconName} size={24} color={color} />;
                    },
                })}
            >
                <Tab.Screen
                    name='Cardapio'
                    component={Cardapio}
                    options={{
                        headerShown: false,
                    }}
                />
                <Tab.Screen
                    name='Pedido'
                    component={Pedido}
                    options={{
                        headerShown: false,
                    }}
                />
                <Tab.Screen
                    name='Perfil'
                    component={Perfil}
                    options={{
                        headerShown: false,
                    }}
                />
            </Tab.Navigator>

        </NavigationContainer>
    );
}

export default App;