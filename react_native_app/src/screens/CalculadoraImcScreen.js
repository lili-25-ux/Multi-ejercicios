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

const CalcButton = styled.TouchableOpacity`
  background-color: ${props => props.theme.colors.primary};
  padding: 14px;
  border-radius: 12px;
  align-items: center;
  margin-top: 8px;
`;

const CalcButtonText = styled.Text`
  color: #FFFFFF;
  font-size: 16px;
  font-weight: bold;
`;

const ResultCard = styled.View`
  background-color: #FEF3C7;
  border-radius: 16px;
  padding: 20px;
  margin-top: 20px;
  align-items: center;
  border-width: 1px;
  border-color: #FDE68A;
`;

const ResultSub = styled.Text`
  font-size: 14px;
  color: ${props => props.theme.colors.textSecondary};
`;

const ImcValueText = styled.Text`
  font-size: 36px;
  font-weight: bold;
  color: ${props => props.theme.colors.textPrimary};
  margin-vertical: 4px;
`;

const Badge = styled.View`
  background-color: ${props => props.bg || '#4CAF50'};
  padding: 6px 16px;
  border-radius: 20px;
  margin-top: 8px;
`;

const BadgeText = styled.Text`
  color: #FFFFFF;
  font-weight: bold;
  font-size: 15px;
`;

const AdviceText = styled.Text`
  font-size: 13px;
  color: ${props => props.theme.colors.textSecondary};
  text-align: center;
  margin-top: 12px;
`;

export default function CalculadoraImcScreen() {
  const [pesoText, setPesoText] = useState('');
  const [alturaText, setAlturaText] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const peso = parseFloat(pesoText);
    let altura = parseFloat(alturaText);

    if (isNaN(peso) || peso <= 0 || isNaN(altura) || altura <= 0) {
      Alert.alert('Error', 'Ingrese peso y altura válidos');
      return;
    }

    if (altura > 3.0) {
      altura = altura / 100.0;
    }

    const imc = peso / (altura * altura);

    let cat = '';
    let advice = '';
    let color = '#0284C7';

    if (imc < 18.5) {
      cat = 'Bajo Peso';
      advice = 'Se recomienda consultar con un profesional para alcanzar un peso saludable.';
      color = '#0284C7';
    } else if (imc < 25.0) {
      cat = 'Peso Normal (Saludable)';
      advice = '¡Excelente! Mantén hábitos saludables y ejercicio regular.';
      color = '#059669';
    } else if (imc < 30.0) {
      cat = 'Sobrepeso';
      advice = 'Incopora hábitos de alimentación saludable y actividad física constante.';
      color = '#D97706';
    } else if (imc < 35.0) {
      cat = 'Obesidad Grado I';
      advice = 'Riesgo moderado. Es aconsejable consultar con un médico especialista.';
      color = '#EA580C';
    } else if (imc < 40.0) {
      cat = 'Obesidad Grado II';
      advice = 'Riesgo elevado. Se requiere valoración médica para control ponderal.';
      color = '#DC2626';
    } else {
      cat = 'Obesidad Grado III';
      advice = 'Riesgo muy alto. Requiere supervisión médica especializada prioritariamente.';
      color = '#991B1B';
    }

    setResultado({ val: imc.toFixed(1), cat, advice, color });
  };

  return (
    <SafeAreaContainer>
      <Container>
        <Label>Peso (kg):</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 70"
          value={pesoText}
          onChangeText={setPesoText}
        />

        <Label>Altura (cm):</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 175"
          value={alturaText}
          onChangeText={setAlturaText}
        />

        <CalcButton activeOpacity={0.8} onPress={calcular}>
          <CalcButtonText>Calcular IMC</CalcButtonText>
        </CalcButton>

        {resultado && (
          <ResultCard>
            <ResultSub>Tu Índice de Masa Corporal</ResultSub>
            <ImcValueText>{resultado.val}</ImcValueText>
            <Badge bg={resultado.color}>
              <BadgeText>{resultado.cat}</BadgeText>
            </Badge>
            <AdviceText>{resultado.advice}</AdviceText>
          </ResultCard>
        )}
      </Container>
    </SafeAreaContainer>
  );
}