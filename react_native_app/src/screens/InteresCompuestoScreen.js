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

const FreqRow = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 12px;
`;

const FreqButton = styled.TouchableOpacity`
  padding: 10px 14px;
  border-radius: 10px;
  background-color: ${props => props.selected ? '#0284C7' : '#F1F5F9'};
  margin: 3px;
`;

const FreqText = styled.Text`
  color: ${props => props.selected ? '#FFFFFF' : '#334155'};
  font-weight: bold;
  font-size: 13px;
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
  background-color: #E0F2FE;
  border-radius: 16px;
  padding: 16px;
  margin-top: 20px;
  border-width: 1px;
  border-color: #BAE6FD;
`;

const ResultTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #0284C7;
  margin-bottom: 8px;
`;

const MainAmount = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: #0369A1;
`;

const SubText = styled.Text`
  font-size: 15px;
  color: ${props => props.theme.colors.textSecondary};
  margin-top: 4px;
`;

const BreakdownTitle = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: #0284C7;
  margin-top: 14px;
  margin-bottom: 6px;
`;

const BreakdownRow = styled.Text`
  font-size: 14px;
  color: ${props => props.theme.colors.textPrimary};
  margin-vertical: 2px;
`;

const frequencies = [
  { label: 'Anual (1/año)', n: 1 },
  { label: 'Semestral (2/año)', n: 2 },
  { label: 'Trimestral (4/año)', n: 4 },
  { label: 'Mensual (12/año)', n: 12 },
];

export default function InteresCompuestoScreen() {
  const [capitalText, setCapitalText] = useState('');
  const [tasaText, setTasaText] = useState('');
  const [tiempoText, setTiempoText] = useState('');
  const [selectedFreqIndex, setSelectedFreqIndex] = useState(0);
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const P = parseFloat(capitalText);
    const tasa = parseFloat(tasaText);
    const t = parseInt(tiempoText, 10);

    if (isNaN(P) || P <= 0 || isNaN(tasa) || tasa < 0 || isNaN(t) || t <= 0) {
      Alert.alert('Error', 'Ingrese valores válidos para capital, tasa y tiempo');
      return;
    }

    const n = frequencies[selectedFreqIndex].n;
    const r = tasa / 100.0;
    const montoFinal = P * Math.pow(1 + r / n, n * t);
    const interesTotal = montoFinal - P;

    const breakdown = [];
    for (let year = 1; year <= t; year++) {
      const montoYear = P * Math.pow(1 + r / n, n * year);
      const interesYear = montoYear - P;
      breakdown.push(`Año ${year}:  $${montoYear.toFixed(2)} USD  (Interés acum: $${interesYear.toFixed(2)})`);
    }

    setResultado({
      montoFinal: montoFinal.toFixed(2),
      interesTotal: interesTotal.toFixed(2),
      breakdown
    });
  };

  return (
    <SafeAreaContainer>
      <Container>
        <Label>Capital Inicial ($):</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 1000"
          value={capitalText}
          onChangeText={setCapitalText}
        />

        <Label>Tasa de Interés Anual (%):</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 5"
          value={tasaText}
          onChangeText={setTasaText}
        />

        <Label>Tiempo (Años):</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 5"
          value={tiempoText}
          onChangeText={setTiempoText}
        />

        <Label>Frecuencia de capitalización:</Label>
        <FreqRow>
          {frequencies.map((f, idx) => (
            <FreqButton
              key={idx}
              selected={selectedFreqIndex === idx}
              onPress={() => setSelectedFreqIndex(idx)}
            >
              <FreqText selected={selectedFreqIndex === idx}>{f.label}</FreqText>
            </FreqButton>
          ))}
        </FreqRow>

        <CalcButton activeOpacity={0.8} onPress={calcular}>
          <CalcButtonText>Calcular Crecimiento</CalcButtonText>
        </CalcButton>

        {resultado && (
          <ResultCard>
            <ResultTitle>Resumen Financiero</ResultTitle>
            <MainAmount>Monto Final: ${resultado.montoFinal} USD</MainAmount>
            <SubText>Interés total generado: ${resultado.interesTotal} USD</SubText>

            <BreakdownTitle>Crecimiento Año a Año:</BreakdownTitle>
            {resultado.breakdown.map((row, idx) => (
              <BreakdownRow key={idx}>{row}</BreakdownRow>
            ))}
          </ResultCard>
        )}
      </Container>
    </SafeAreaContainer>
  );
}