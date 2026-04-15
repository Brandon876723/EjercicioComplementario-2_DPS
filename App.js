import React, { useState } from 'react';
import { View, Text, Modal, Button, StyleSheet } from 'react-native';
import ParticipantInput from './src/components/ParticipantInput';
import ParticipantList from './src/components/ParticipantList';

export default function App() {
  const [participants, setParticipants] = useState([]);
  const [winner, setWinner] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const addParticipant = (name) => {
    setParticipants([...participants, name]);
  };

  const selectWinner = () => {
    if (participants.length > 0) {
      const randomIndex = Math.floor(Math.random() * participants.length);
      const selectedWinner = participants[randomIndex];
      setWinner(selectedWinner);
      setModalVisible(true);
    }
  };

  const resetRaffle = () => {
    setParticipants([]);
    setWinner(null);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Aplicación de Rifas </Text>
      <ParticipantInput onAddParticipant={addParticipant} />
      <ParticipantList
        participants={participants}
        winner={winner}
        onSelectWinner={selectWinner}
        onReset={resetRaffle}
      />

      {/* para ver al ganador */}
      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>¡El ganador es: {winner}!</Text>
            <Button title="Cerrar" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: 'white', padding: 30, margin: 20, borderRadius: 10, alignItems: 'center' },
  modalText: { fontSize: 22, marginBottom: 20 },
});
