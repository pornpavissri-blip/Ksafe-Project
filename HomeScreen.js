import React from 'react';
import { StyleSheet, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';

// 💡 สำคัญมาก: ต้องมี { onGoToProfile } ในวงเล็บนี้
export default function HomeScreen({ onGoToProfile }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.centerContent}>
        <Text style={styles.title}>Ksafe Dashboard</Text>

        <TouchableOpacity style={styles.button} onPress={onGoToProfile}>
          <Text style={styles.buttonText}>ดูหน้าโปรไฟล์ของฉัน</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 30, color: '#333' },
  button: { backgroundColor: '#F5A623', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 12 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});