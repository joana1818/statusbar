import Constants from 'expo-constants';
import React, { useRef, useState } from 'react';
import { Animated, Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const STATUSBAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : Constants.statusBarHeight;

export default function App() {
  const [hidden, setHidden] = useState(false);
  const anim = useRef<Animated.Value>(new Animated.Value(0)).current; 

  const toggle = () => {
    const toValue = hidden ? 0 : 1;
    Animated.timing(anim, {
      toValue,
      duration: 350,
      useNativeDriver: true,
    }).start();
    setHidden(!hidden);
  };

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -STATUSBAR_HEIGHT],
  });

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1E90FF" barStyle="dark-content" hidden={hidden} animated />

      <Animated.View style={[styles.statusSpacer, { transform: [{ translateY }] }]} />

      <View style={styles.content}>
        <Text style={styles.title}>StatusBar azul com texto escuro</Text>

        <TouchableOpacity onPress={toggle} style={styles.button} activeOpacity={0.8}>
          <Text style={styles.buttonText}>{hidden ? 'Exibir StatusBar' : 'Ocultar StatusBar'}</Text>
        </TouchableOpacity>

        <Text style={styles.help}>Ao tocar no botão a barra de status será ocultada ou exibida com animação</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  statusSpacer: { height: STATUSBAR_HEIGHT, backgroundColor: '#1E90FF', width: '100%' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 20, textAlign: 'center' },
  button: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, backgroundColor: '#1E90FF' },
  buttonText: { color: '#fff', fontWeight: '600' },
  help: { marginTop: 16, color: '#444', textAlign: 'center' },
});
