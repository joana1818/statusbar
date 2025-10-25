import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, StatusBar } from 'react-native';

export default function App() {
  const [hidden, setHidden] = useState(false);

  const toggleStatusBar = () => {
    setHidden(!hidden);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#007AFF" 
        barStyle="dark-content"   
        hidden={hidden}           
        animated={true}           
      />

      <Text style={styles.title}>Exemplo de StatusBar</Text>

      <Button
        title={hidden ? 'Mostrar StatusBar' : 'Ocultar StatusBar'}
        onPress={toggleStatusBar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EFEFEF',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});
