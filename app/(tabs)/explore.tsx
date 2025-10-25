import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ExploreScreen() {
  return (
    <ThemedView style={styles.container}>
      <IconSymbol name="chevron.left.forwardslash.chevron.right" size={100} color="#808080" />
      <ThemedText type="title" style={styles.title}>
        Explore
      </ThemedText>
      <ThemedText>
        This app includes example code to help you get started.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { marginTop: 20, fontSize: 24 },
});
