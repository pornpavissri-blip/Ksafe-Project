import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ onBack }) {
  return (
    <ScrollView style={styles.container}>
      {/* ปุ่มย้อนกลับ */}
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#F5A623" />
        <Text style={styles.backText}>กลับหน้าหลัก</Text>
      </TouchableOpacity>

      {/* 1. ข้อมูลพื้นฐาน */}
      <View style={styles.headerContainer}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }}
          style={styles.profilePic}
        />
        <View style={styles.headerInfo}>
          <Text style={styles.pageTitle}>โปรไฟล์</Text>
          <Text style={styles.infoText}>ชื่อ : พรภาวิชญ์ ศรีนามน</Text>
          <Text style={styles.infoText}>เบอร์ : 0xx-xxx-xxxx</Text>
        </View>
      </View>

      <View style={styles.orangeCard}>
        <Text style={styles.cardTitle}>ข้อมูลสุขภาพ</Text>
        <Text style={styles.cardText}>อายุ 20 | กรุ๊ปเลือด A</Text>
        <Text style={styles.cardText}>น้ำหนัก 60 กก. | ส่วนสูง 178 ซม.</Text>
        <Text style={styles.cardText}>โรคประจำตัว : ไม่มี</Text>
      </View>

      {/* 2. ที่อยู่ และ 3. รายชื่อติดต่อฉุกเฉิน */}
      <TouchableOpacity style={styles.actionCard}>
        <Ionicons name="map-outline" size={24} color="#555" />
        <Text style={styles.actionTitle}>จัดการที่อยู่ปัจจุบัน</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionCard}>
        <Ionicons name="people-outline" size={24} color="#555" />
        <Text style={styles.actionTitle}>รายชื่อติดต่อฉุกเฉิน</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, paddingTop: 50 },
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  backText: { color: '#F5A623', fontSize: 16, fontWeight: 'bold', marginLeft: 5 },
  headerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  profilePic: { width: 70, height: 70, borderRadius: 35, marginRight: 15 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },
  infoText: { fontSize: 14, color: '#666' },
  orangeCard: { backgroundColor: '#F5A623', borderRadius: 15, padding: 20, marginBottom: 20 },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  cardText: { color: '#fff', fontSize: 15, marginBottom: 5 },
  actionCard: { flexDirection: 'row', alignItems: 'center', padding: 18, backgroundColor: '#f9f9f9', borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#eee' },
  actionTitle: { fontSize: 16, marginLeft: 15, color: '#333', fontWeight: '500' }
});