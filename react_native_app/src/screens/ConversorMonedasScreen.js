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

const CurrencyRow = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 8px;
`;

const CurrencyButton = styled.TouchableOpacity`
  padding: 10px 14px;
  border-radius: 10px;
  background-color: ${props => props.selected ? '#7C3AED' : '#F1F5F9'};
  margin: 3px;
`;

const CurrencyText = styled.Text`
  color: ${props => props.selected ? '#FFFFFF' : '#334155'};
  font-weight: bold;
  font-size: 13px;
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
  background-color: #EDE9FE;
  border-radius: 16px;
  padding: 16px;
  margin-top: 20px;
  border-width: 1px;
  border-color: #DDD6FE;
`;

const ResultTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #7C3AED;
  margin-bottom: 8px;
`;

const MainVal = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: #5B21B6;
`;

const BreakdownTitle = styled.Text`
  font-size: 15px;
  font-weight: bold;
  color: #7C3AED;
  margin-top: 14px;
  margin-bottom: 6px;
`;

const RowText = styled.Text`
  font-size: 14px;
  color: ${props => props.theme.colors.textPrimary};
  margin-vertical: 2px;
`;

const currencies = [
  { code: 'USD', name: 'USD ($)', rate: 1.0, symbol: '$' },
  { code: 'EUR', name: 'EUR (€)', rate: 0.92, symbol: '€' },
  { code: 'GBP', name: 'GBP (£)', rate: 0.79, symbol: '£' },
  { code: 'MXN', name: 'MXN ($)', rate: 17.50, symbol: '$ MXN' },
  { code: 'COP', name: 'COP ($)', rate: 4150.0, symbol: '$ COP' },
];

export default function ConversorMonedasScreen() {
  const [montoText, setMontoText] = useState('');
  const [idxOrigen, setIdxOrigen] = useState(0);
  const [idxDestino, setIdxDestino] = useState(1);
  const [resultado, setResultado] = useState(null);

  const convertir = () => {
    const monto = parseFloat(montoText);
    if (isNaN(monto) || monto <= 0) {
      Alert.alert('Error', 'Ingrese un monto válido');
      return;
    }

    const cOrigen = currencies[idxOrigen];
    const cDestino = currencies[idxDestino];

    const montoUSD = monto / cOrigen.rate;
    const resDestino = montoUSD * cDestino.rate;

    const allCalculated = currencies.map(c => ({
      name: c.name,
      val: (montoUSD * c.rate).toFixed(2)
    }));

    setResultado({
      origStr: `${monto} ${cOrigen.symbol}`,
      destStr: `${resDestino.toFixed(2)} ${cDestino.symbol}`,
      allCalculated
    });
  };

  return (
    <SafeAreaContainer>
      <Container>
        <Label>Monto a convertir:</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 100"
          value={montoText}
          onChangeText={setMontoText}
        />

        <Label>Moneda de Origen:</Label>
        <CurrencyRow>
          {currencies.map((c, idx) => (
            <CurrencyButton
              key={idx}
              selected={idxOrigen === idx}
              onPress={() => setIdxOrigen(idx)}
            >
              <CurrencyText selected={idxOrigen === idx}>{c.code}</CurrencyText>
            </CurrencyButton>
          ))}
        </CurrencyRow>

        <Label>Moneda de Destino:</Label>
        <CurrencyRow>
          {currencies.map((c, idx) => (
            <CurrencyButton
              key={idx}
              selected={idxDestino === idx}
              onPress={() => setIdxDestino(idx)}
            >
              <CurrencyText selected={idxDestino === idx}>{c.code}</CurrencyText>
            </CurrencyButton>
          ))}
        </CurrencyRow>

        <CalcButton activeOpacity={0.8} onPress={convertir}>
          <CalcButtonText>Convertir Monedas</CalcButtonText>
        </CalcButton>

        {resultado && (
          <ResultCard>
            <ResultTitle>Resultado de la Conversión</ResultTitle>
            <MainVal>{resultado.origStr} = {resultado.destStr}</MainVal>

            <BreakdownTitle>Equivalencia en las 5 Monedas:</BreakdownTitle>
            {resultado.allCalculated.map((item, idx) => (
              <RowText key={idx}>• {item.name}:  {item.val}</RowText>
            ))}
          </ResultCard>
        )}
      </Container>
    </SafeAreaContainer>
  );
}