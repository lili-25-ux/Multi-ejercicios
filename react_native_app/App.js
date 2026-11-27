import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeProvider } from 'styled-components/native';

import { theme } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import AreaPerimetroScreen from './src/screens/AreaPerimetroScreen';
import ConversorTemperaturaScreen from './src/screens/ConversorTemperaturaScreen';
import TablaMultiplicarScreen from './src/screens/TablaMultiplicarScreen';
import CalculadoraImcScreen from './src/screens/CalculadoraImcScreen';
import NumerosPrimosScreen from './src/screens/NumerosPrimosScreen';
import AdivinaNumeroScreen from './src/screens/AdivinaNumeroScreen';
import InteresCompuestoScreen from './src/screens/InteresCompuestoScreen';
import ConversorMonedasScreen from './src/screens/ConversorMonedasScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor="#3730A3" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#4F46E5',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Multi-Ejercicios' }}
          />
          <Stack.Screen
            name="AreaPerimetro"
            component={AreaPerimetroScreen}
            options={{ title: 'Área y Perímetro' }}
          />
          <Stack.Screen
            name="ConversorTemperatura"
            component={ConversorTemperaturaScreen}
            options={{ title: 'Conversor de Temperatura' }}
          />
          <Stack.Screen
            name="TablaMultiplicar"
            component={TablaMultiplicarScreen}
            options={{ title: 'Tabla de Multiplicar' }}
          />
          <Stack.Screen
            name="CalculadoraImc"
            component={CalculadoraImcScreen}
            options={{ title: 'Calculadora de IMC' }}
          />
          <Stack.Screen
            name="NumerosPrimos"
            component={NumerosPrimosScreen}
            options={{ title: 'Números Primos' }}
          />
          <Stack.Screen
            name="AdivinaNumero"
            component={AdivinaNumeroScreen}
            options={{ title: 'Adivina el Número' }}
          />
          <Stack.Screen
            name="InteresCompuesto"
            component={InteresCompuestoScreen}
            options={{ title: 'Interés Compuesto' }}
          />
          <Stack.Screen
            name="ConversorMonedas"
            component={ConversorMonedasScreen}
            options={{ title: 'Conversor de Monedas' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}