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
  background-color: #F3E8FF;
  border-radius: 16px;
  padding: 16px;
  margin-top: 20px;
  border-width: 1px;
  border-color: #E9D5FF;
`;

const ResultTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #9333EA;
  margin-bottom: 8px;
`;

const ListText = styled.Text`
  font-size: 15px;
  color: ${props => props.theme.colors.textPrimary};
  line-height: 22px;
`;

export default function NumerosPrimosScreen() {
  const [limiteText, setLimiteText] = useState('');
  const [resultado, setResultado] = useState(null);

  const esPrimo = (n) => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  };

  const generar = () => {
    const limit = parseInt(limiteText, 10);
    if (isNaN(limit) || limit < 2) {
      Alert.alert('Error', 'Ingrese un número entero límite mayor o igual a 2');
      return;
    }

    const primos = [];
    for (let i = 2; i <= limit; i++) {
      if (esPrimo(i)) primos.push(i);
    }

    setResultado({ count: primos.length, limit, listStr: primos.join(', ') });
  };

  return (
    <SafeAreaContainer>
      <Container>
        <Label>Límite máximo:</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 100"
          value={limiteText}
          onChangeText={setLimiteText}
        />

        <CalcButton activeOpacity={0.8} onPress={generar}>
          <CalcButtonText>Generar Números Primos</CalcButtonText>
        </CalcButton>

        {resultado && (
          <ResultCard>
            <ResultTitle>Números primos hasta {resultado.limit} ({resultado.count} encontrados):</ResultTitle>
            <ListText>{resultado.listStr}</ListText>
          </ResultCard>
        )}
      </Container>
    </SafeAreaContainer>
  );
}