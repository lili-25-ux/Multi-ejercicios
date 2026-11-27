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

const RadioContainer = styled.View`
  flex-direction: row;
  margin-bottom: 12px;
`;

const RadioButton = styled.TouchableOpacity`
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  background-color: ${props => props.selected ? props.theme.colors.primary : '#E2E8F0'};
  align-items: center;
  margin-horizontal: 3px;
`;

const RadioText = styled.Text`
  color: ${props => props.selected ? '#FFFFFF' : '#334155'};
  font-weight: bold;
  font-size: 13px;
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

const CalcButton = styled.TouchableOpacity`
  background-color: ${props => props.theme.colors.primary};
  padding: 14px;
  border-radius: 12px;
  align-items: center;
  margin-top: 12px;
`;

const CalcButtonText = styled.Text`
  color: #FFFFFF;
  font-size: 16px;
  font-weight: bold;
`;

const ResultCard = styled.View`
  background-color: #EEF2FF;
  border-radius: 16px;
  padding: 16px;
  margin-top: 20px;
  border-width: 1px;
  border-color: #C7D2FE;
`;

const ResultTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 8px;
`;

const ResultText = styled.Text`
  font-size: 16px;
  color: ${props => props.theme.colors.textPrimary};
  margin-vertical: 2px;
`;

export default function AreaPerimetroScreen() {
  const [figura, setFigura] = useState('circulo');
  const [campo1, setCampo1] = useState('');
  const [campo2, setCampo2] = useState('');
  const [campo3, setCampo3] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const val1 = parseFloat(campo1);
    if (isNaN(val1) || val1 <= 0) {
      Alert.alert('Error', 'Ingrese una medida válida en el primer campo');
      return;
    }

    let area = 0;
    let perimetro = 0;

    if (figura === 'circulo') {
      area = Math.PI * val1 * val1;
      perimetro = 2 * Math.PI * val1;
    } else if (figura === 'rectangulo') {
      const val2 = parseFloat(campo2);
      if (isNaN(val2) || val2 <= 0) {
        Alert.alert('Error', 'Ingrese una altura válida para el rectángulo');
        return;
      }
      area = val1 * val2;
      perimetro = 2 * (val1 + val2);
    } else if (figura === 'triangulo') {
      const val2 = parseFloat(campo2);
      const val3 = parseFloat(campo3);
      if (isNaN(val2) || val2 <= 0 || isNaN(val3) || val3 <= 0) {
        Alert.alert('Error', 'Ingrese todas las medidas válidas del triángulo');
        return;
      }
      area = (val1 * val2) / 2;
      perimetro = val1 + val2 + val3;
    }

    setResultado({ area: area.toFixed(2), perimetro: perimetro.toFixed(2) });
  };

  return (
    <SafeAreaContainer>
      <Container>
        <Label>Selecciona la figura geométrica:</Label>
        <RadioContainer>
          <RadioButton selected={figura === 'circulo'} onPress={() => { setFigura('circulo'); setResultado(null); }}>
            <RadioText selected={figura === 'circulo'}>Círculo</RadioText>
          </RadioButton>
          <RadioButton selected={figura === 'rectangulo'} onPress={() => { setFigura('rectangulo'); setResultado(null); }}>
            <RadioText selected={figura === 'rectangulo'}>Rectángulo</RadioText>
          </RadioButton>
          <RadioButton selected={figura === 'triangulo'} onPress={() => { setFigura('triangulo'); setResultado(null); }}>
            <RadioText selected={figura === 'triangulo'}>Triángulo</RadioText>
          </RadioButton>
        </RadioContainer>

        <Label>{figura === 'circulo' ? 'Radio (r):' : 'Base (b) / Lado A:'}</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ingrese valor"
          value={campo1}
          onChangeText={setCampo1}
        />

        {figura !== 'circulo' && (
          <>
            <Label>Altura (h) / Lado B:</Label>
            <StyledInput
              keyboardType="numeric"
              placeholder="Ingrese valor"
              value={campo2}
              onChangeText={setCampo2}
            />
          </>
        )}

        {figura === 'triangulo' && (
          <>
            <Label>Lado C:</Label>
            <StyledInput
              keyboardType="numeric"
              placeholder="Ingrese valor"
              value={campo3}
              onChangeText={setCampo3}
            />
          </>
        )}

        <CalcButton activeOpacity={0.8} onPress={calcular}>
          <CalcButtonText>Calcular Área y Perímetro</CalcButtonText>
        </CalcButton>

        {resultado && (
          <ResultCard>
            <ResultTitle>Resultados</ResultTitle>
            <ResultText>Área: {resultado.area} u²</ResultText>
            <ResultText>Perímetro: {resultado.perimetro} u</ResultText>
          </ResultCard>
        )}
      </Container>
    </SafeAreaContainer>
  );
}