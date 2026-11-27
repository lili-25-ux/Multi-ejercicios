import React, { useState } from 'react';
import { ScrollView, StatusBar, Platform, Alert } from 'react-native';
import styled from 'styled-components/native';

const SafeAreaContainer = styled.SafeAreaView`
  flex: 1;
  background-color: ${props => props.theme.colors.background};
  padding-top: ${Platform.OS === 'android' ? StatusBar.currentHeight || 10 : 0}px;
`;

const Container = styled.ScrollView`
  flex: 1;
  padding: 16px;
`;

const Label = styled.Text`
  font-size: 15px;
  font-weight: bold;
  color: ${props => props.theme.colors.textPrimary};
  margin-top: 12px;
  margin-bottom: 6px;
`;

const StyledInput = styled.TextInput`
  background-color: ${props => props.theme.colors.inputBg};
  border-width: 1px;
  border-color: ${props => props.theme.colors.cardBorder};
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 16px;
  color: ${props => props.theme.colors.textPrimary};
  margin-bottom: 12px;
`;

const OptionButton = styled.TouchableOpacity`
  padding: 12px;
  border-radius: 10px;
  background-color: ${props => props.selected ? '#0891B2' : '#F1F5F9'};
  margin-vertical: 4px;
`;

const OptionText = styled.Text`
  color: ${props => props.selected ? '#FFFFFF' : '#334155'};
  font-weight: bold;
  font-size: 14px;
`;

const CalcButton = styled.TouchableOpacity`
  background-color: ${props => props.theme.colors.primary};
  padding: 14px;
  border-radius: 12px;
  align-items: center;
  margin-top: 16px;
`;

const CalcButtonText = styled.Text`
  color: #FFFFFF;
  font-size: 16px;
  font-weight: bold;
`;

const ResultCard = styled.View`
  background-color: #ECFEFF;
  border-radius: 16px;
  padding: 16px;
  margin-top: 20px;
  border-width: 1px;
  border-color: #A5F3FC;
`;

const ResultTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #0891B2;
  margin-bottom: 8px;
`;

const ResultVal = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${props => props.theme.colors.textPrimary};
`;

const conversions = [
  'Celsius (°C) ➔ Fahrenheit (°F)',
  'Fahrenheit (°F) ➔ Celsius (°C)',
  'Celsius (°C) ➔ Kelvin (K)',
  'Kelvin (K) ➔ Celsius (°C)',
  'Fahrenheit (°F) ➔ Kelvin (K)',
  'Kelvin (K) ➔ Fahrenheit (°F)'
];

export default function ConversorTemperaturaScreen() {
  const [val, setVal] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [resultado, setResultado] = useState(null);

  const convertir = () => {
    const temp = parseFloat(val);
    if (isNaN(temp)) {
      Alert.alert('Error', 'Ingrese una temperatura válida');
      return;
    }

    let res = 0;
    let unit = '';

    switch (selectedIndex) {
      case 0: res = (temp * 9 / 5) + 32; unit = '°F'; break;
      case 1: res = (temp - 32) * 5 / 9; unit = '°C'; break;
      case 2: res = temp + 273.15; unit = 'K'; break;
      case 3: res = temp - 273.15; unit = '°C'; break;
      case 4: res = (temp - 32) * 5 / 9 + 273.15; unit = 'K'; break;
      case 5: res = (temp - 273.15) * 9 / 5 + 32; unit = '°F'; break;
      default: break;
    }

    setResultado(`${res.toFixed(2)} ${unit}`);
  };

  return (
    <SafeAreaContainer>
      <Container>
        <Label>Temperatura a convertir:</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ingrese valor"
          value={val}
          onChangeText={setVal}
        />

        <Label>Tipo de conversión:</Label>
        {conversions.map((item, idx) => (
          <OptionButton
            key={idx}
            selected={selectedIndex === idx}
            onPress={() => setSelectedIndex(idx)}
          >
            <OptionText selected={selectedIndex === idx}>{item}</OptionText>
          </OptionButton>
        ))}

        <CalcButton activeOpacity={0.8} onPress={convertir}>
          <CalcButtonText>Convertir Temperatura</CalcButtonText>
        </CalcButton>

        {resultado && (
          <ResultCard>
            <ResultTitle>Resultado</ResultTitle>
            <ResultVal>{resultado}</ResultVal>
          </ResultCard>
        )}
      </Container>
    </SafeAreaContainer>
  );
}