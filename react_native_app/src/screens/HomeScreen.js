import React from 'react';
import { ScrollView, StatusBar, Platform } from 'react-native';
import styled from 'styled-components/native';

const SafeAreaContainer = styled.SafeAreaView`
  flex: 1;
  background-color: ${props => props.theme.colors.background};
  padding-top: ${Platform.OS === 'android' ? StatusBar.currentHeight || 20 : 0}px;
`;

const Container = styled.ScrollView`
  flex: 1;
  padding: 16px;
`;

const HeaderBanner = styled.View`
  background-color: ${props => props.theme.colors.primary};
  border-radius: 20px;
  padding: 20px;
  margin-bottom: 20px;
`;

const TagText = styled.Text`
  background-color: rgba(255, 255, 255, 0.2);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: bold;
  padding: 4px 10px;
  border-radius: 6px;
  align-self: flex-start;
  margin-bottom: 8px;
`;

const BannerTitle = styled.Text`
  color: #FFFFFF;
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 4px;
`;

const BannerSub = styled.Text`
  color: #E0E7FF;
  font-size: 13px;
`;

const SectionTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${props => props.theme.colors.textPrimary};
  margin-bottom: 12px;
`;

const ExerciseCard = styled.TouchableOpacity`
  background-color: ${props => props.theme.colors.cardBg};
  border-radius: 16px;
  border-width: 1px;
  border-color: ${props => props.theme.colors.cardBorder};
  padding: 14px;
  margin-bottom: 12px;
  flex-direction: row;
  align-items: center;
`;

const IconBadge = styled.View`
  width: 46px;
  height: 46px;
  border-radius: 23px;
  background-color: ${props => props.bg || '#EEF2FF'};
  justify-content: center;
  align-items: center;
  margin-right: 14px;
`;

const IconText = styled.Text`
  font-size: 20px;
`;

const CardContent = styled.View`
  flex: 1;
`;

const CardTitle = styled.Text`
  font-size: 15px;
  font-weight: bold;
  color: ${props => props.theme.colors.textPrimary};
`;

const CardDesc = styled.Text`
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
  margin-top: 2px;
`;

const ArrowText = styled.Text`
  font-size: 18px;
  color: ${props => props.theme.colors.textSecondary};
`;

const exercises = [
  { id: '1', key: 'AreaPerimetro', title: '1. Área y Perímetro', desc: 'Calcula área y perímetro de círculo, rectángulo o triángulo.', icon: '📐', bg: '#EEF2FF' },
  { id: '2', key: 'ConversorTemperatura', title: '2. Conversor de Temperatura', desc: 'Convierte temperaturas entre Celsius, Fahrenheit y Kelvin.', icon: '🌡️', bg: '#ECFEFF' },
  { id: '3', key: 'TablaMultiplicar', title: '3. Tabla de Multiplicar', desc: 'Genera la tabla del 1 al 10 para cualquier número.', icon: '✖️', bg: '#ECFDF5' },
  { id: '4', key: 'CalculadoraImc', title: '4. Calculadora de IMC', desc: 'Calcula el Índice de Masa Corporal y categoría de salud.', icon: '⚖️', bg: '#FEF3C7' },
  { id: '5', key: 'NumerosPrimos', title: '5. Números Primos', desc: 'Lista los números primos existentes hasta un límite.', icon: '⭐', bg: '#F3E8FF' },
  { id: '6', key: 'AdivinaNumero', title: '6. Adivina el Número', desc: 'Juego para adivinar un número aleatorio con pistas.', icon: '🎮', bg: '#FFE4E6' },
  { id: '7', key: 'InteresCompuesto', title: '7. Interés Compuesto', desc: 'Calcula el crecimiento financiero período a período.', icon: '📈', bg: '#E0F2FE' },
  { id: '8', key: 'ConversorMonedas', title: '8. Conversor de Monedas', desc: 'Convierte montos entre 5 divisas mundiales.', icon: '💱', bg: '#EDE9FE' },
];

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaContainer>
      <Container contentContainerStyle={{ paddingBottom: 30 }}>
        <HeaderBanner>
          <TagText>⚡ REACT NATIVE • EXPO & STYLED COMPONENTS</TagText>
          <BannerTitle>Suite Multi-Ejercicios</BannerTitle>
          <BannerSub>Selecciona cualquiera de las 8 mini-aplicaciones para comenzar.</BannerSub>
        </HeaderBanner>

        <SectionTitle>Ejercicios Disponibles</SectionTitle>

        {exercises.map(item => (
          <ExerciseCard
            key={item.id}
            activeOpacity={0.7}
            onPress={() => navigation.navigate(item.key)}
          >
            <IconBadge bg={item.bg}>
              <IconText>{item.icon}</IconText>
            </IconBadge>
            <CardContent>
              <CardTitle>{item.title}</CardTitle>
              <CardDesc>{item.desc}</CardDesc>
            </CardContent>
            <ArrowText>➔</ArrowText>
          </ExerciseCard>
        ))}
      </Container>
    </SafeAreaContainer>
  );
}