import React from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';

const ParticipantList = ({ participants, winner, onSelectWinner, onReset }) => {
  return (
    <View style={styles.listContainer}>
      <FlatList
        data={participants}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={item === winner ? styles.winner : styles.participant}>
            {item}
          </Text>
        )}
      />
      <View style={styles.buttonContainer}>
        <Button title="Seleccionar ganador" onPress={onSelectWinner} />
        <Button title="Reiniciar rifa" onPress={onReset} color="red" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: { flex: 1 },
  participant: { fontSize: 18, padding: 5 },
  winner: { fontSize: 18, padding: 5, fontWeight: 'bold', color: 'green' },
  buttonContainer: { marginTop: 20 },
});

export default ParticipantList;
