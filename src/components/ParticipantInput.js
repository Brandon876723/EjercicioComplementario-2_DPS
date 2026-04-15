import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

const ParticipantInput = ({ onAddParticipant }) => {
  const [name, setName] = useState('');

  const handleAdd = () => {
    if (name.trim() !== '') {
      onAddParticipant(name);
      setName('');
    }
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Ingresa un nombre"
        value={name}
        onChangeText={setName}
      />
      <Button title="Agregar" onPress={handleAdd} />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: { flexDirection: 'row', marginBottom: 20, justifyContent: 'space-between' },
  input: { borderBottomWidth: 1, flex: 1, marginRight: 10, padding: 5 },
});

export default ParticipantInput;
