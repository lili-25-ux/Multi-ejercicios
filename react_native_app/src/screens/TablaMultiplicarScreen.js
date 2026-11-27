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
  background-color: #ECFDF5;
  border-radius: 16px;
  padding: 16px;
  margin-top: 20px;
  border-width: 1px;
  border-color: #A7F3D0;
`;

const ResultTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #059669;
  margin-bottom: 10px;
`;

const TableRowText = styled.Text`
  font-size: 16px;
  color: ${props => props.theme.colors.textPrimary};
  margin-vertical: 3px;
`;

export default function TablaMultiplicarScreen() {
  const [numText, setNumText] = useState('');
  const [rows, setRows] = useState([]);
  const [numberBase, setNumberBase] = useState(null);

  const generar = () => {
    const n = parseInt(numText, 10);
    if (isNaN(n)) {
      Alert.alert('Error', 'Ingrese un número entero válido');
      return;
    }

    const table = [];
    for (let i = 1; i <= 10; i++) {
      table.push(`${n}  ×  ${i}  =  ${n * i}`);
    }
    setNumberBase(n);
    setRows(table);
  };

  return (
    <SafeAreaContainer>
      <Container>
        <Label>Número base:</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 7"
          value={numText}
          onChangeText={setNumText}
        />

        <CalcButton activeOpacity={0.8} onPress={generar}>
          <CalcButtonText>Generar Tabla (1 al 10)</CalcButtonText>
        </CalcButton>

        {rows.length > 0 && (
          <ResultCard>
            <ResultTitle>Tabla del {numberBase}</ResultTitle>
            {rows.map((line, idx) => (
              <TableRowText key={idx}>{line}</TableRowText>
            ))}
          </ResultCard>
        )}
      </Container>
    </SafeAreaContainer>
  );
}