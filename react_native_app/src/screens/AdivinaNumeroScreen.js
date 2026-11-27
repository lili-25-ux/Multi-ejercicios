import React, { useState, useEffect } from 'react';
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

const InfoCard = styled.View`
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 16px;
  align-items: center;
  border-width: 1px;
  border-color: ${props => props.theme.colors.cardBorder};
`;

const InfoTitle = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${props => props.theme.colors.primary};
`;

const InfoSub = styled.Text`
  font-size: 14px;
  color: ${props => props.theme.colors.textSecondary};
  margin-top: 4px;
`;

const Label = styled.Text`
  font-size: 15px;
  font-weight: bold;
  color: ${props => props.theme.colors.textPrimary};
  margin-top: 16px;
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

const ButtonRow = styled.View`
  flex-direction: row;
  margin-top: 8px;
`;

const GuessButton = styled.TouchableOpacity`
  flex: 1;
  background-color: ${props => props.theme.colors.primary};
  padding: 14px;
  border-radius: 12px;
  align-items: center;
  margin-right: 6px;
  opacity: ${props => props.disabled ? 0.5 : 1};
`;

const ResetButton = styled.TouchableOpacity`
  flex: 1;
  border-width: 2px;
  border-color: ${props => props.theme.colors.primary};
  padding: 14px;
  border-radius: 12px;
  align-items: center;
  margin-left: 6px;
`;

const ButtonText = styled.Text`
  color: #FFFFFF;
  font-size: 15px;
  font-weight: bold;
`;

const ResetButtonText = styled.Text`
  color: ${props => props.theme.colors.primary};
  font-size: 15px;
  font-weight: bold;
`;

const ClueCard = styled.View`
  background-color: #FFE4E6;
  border-radius: 16px;
  padding: 20px;
  margin-top: 20px;
  align-items: center;
  border-width: 1px;
  border-color: #FECDD3;
`;

const ClueText = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${props => props.theme.colors.textPrimary};
  text-align: center;
`;

export default function AdivinaNumeroScreen() {
  const [targetNumber, setTargetNumber] = useState(0);
  const [intentos, setIntentos] = useState(0);
  const [intentoText, setIntentoText] = useState('');
  const [pista, setPista] = useState('¡Ingresa una suposición y presiona Adivinar!');
  const [juegoTerminado, setJuegoTerminado] = useState(false);

  const iniciarJuego = () => {
    const rand = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(rand);
    setIntentos(0);
    setIntentoText('');
    setPista('¡Ingresa una suposición y presiona Adivinar!');
    setJuegoTerminado(false);
  };

  useEffect(() => {
    iniciarJuego();
  }, []);

  const adivinar = () => {
    if (juegoTerminado) return;

    const val = parseInt(intentoText, 10);
    if (isNaN(val) || val < 1 || val > 100) {
      Alert.alert('Error', 'Ingrese un número entero entre 1 y 100');
      return;
    }

    const nuevosIntentos = intentos + 1;
    setIntentos(nuevosIntentos);

    if (val < targetNumber) {
      setPista(`💡 ¡El número secreto es MAYOR que ${val}!`);
    } else if (val > targetNumber) {
      setPista(`💡 ¡El número secreto es MENOR que ${val}!`);
    } else {
      setPista(`🎉 ¡FELICIDADES!\nAdivinaste el número secreto (${targetNumber}) en ${nuevosIntentos} intentos.`);
      setJuegoTerminado(true);
    }
    setIntentoText('');
  };

  return (
    <SafeAreaContainer>
      <Container>
        <InfoCard>
          <InfoTitle>¡He pensado un número entre 1 y 100!</InfoTitle>
          <InfoSub>Intentos realizados: {intentos}</InfoSub>
        </InfoCard>

        <Label>Tu número:</Label>
        <StyledInput
          keyboardType="numeric"
          placeholder="Ejemplo: 42"
          value={intentoText}
          onChangeText={setIntentoText}
        />

        <ButtonRow>
          <GuessButton disabled={juegoTerminado} onPress={adivinar}>
            <ButtonText>Adivinar</ButtonText>
          </GuessButton>
          <ResetButton onPress={iniciarJuego}>
            <ResetButtonText>Nuevo Juego</ResetButtonText>
          </ResetButton>
        </ButtonRow>

        <ClueCard>
          <ClueText>{pista}</ClueText>
        </ClueCard>
      </Container>
    </SafeAreaContainer>
  );
}