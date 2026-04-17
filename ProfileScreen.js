import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, TextInput, Modal, FlatList, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';

export default function ProfileScreen({ onBack }) {
  const [isEditing, setIsEditing] = useState(false);

  // State สำหรับ Modal ต่างๆ
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [showPickerModal, setShowPickerModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false); // 💡 เพิ่ม State สำหรับเปิดแผนที่

  const [pickerData, setPickerData] = useState([]);
  const [currentPickerField, setCurrentPickerField] = useState('');

  // ข้อมูลโปรไฟล์
  const [profile, setProfile] = useState({
    firstName: 'เจ้มิว',
    lastName: 'พ่อทุกสถาบัน',
    phone: '099-999-9999',
    weight: '60',
    height: '200',
    birthDate: '31/11/2567',
    gender: 'ชาย',
    bloodType: 'A',
    organDonor: 'ฉันไม่ใช่ผู้บริจาคอวัยวะ',
    aboutMe: 'ไม่มี',
    address: 'มหาวิทยาลัยเทคโนโลยีสุรนารี นครราชสีมา',
    coordinate: { latitude: 14.8782, longitude: 102.0194 },
    emergencyContact: { name: 'รถพยาบาลฉุกเฉิน', phone: '1669', icon: 'medical' }
  });

  const emergencyOptions = [
    { id: '1', name: 'สถานีตำรวจ', desc: 'แจ้งเหตุด่วนเหตุร้าย', phone: '191', icon: 'shield-checkmark' },
    { id: '2', name: 'กู้ภัย กู้ชีพ', desc: 'อุบัติเหตุฉุกเฉิน', phone: '1669', icon: 'medical' },
    { id: '3', name: 'เพลิงไหม้', desc: 'แจ้งเหตุเพลิงไหม้', phone: '199', icon: 'flame' },
  ];

  const openPicker = (field, options) => {
    setCurrentPickerField(field);
    setPickerData(options);
    setShowPickerModal(true);
  };

  const selectPickerValue = (value) => {
    setProfile({ ...profile, [currentPickerField]: value });
    setShowPickerModal(false);
  };

  const handleMapPress = (e) => {
    setProfile({ ...profile, coordinate: e.nativeEvent.coordinate });
  };

  const confirmSave = () => {
    setShowConfirmModal(false);
    setIsEditing(false);
  };

  // --- 1. โหมดแก้ไขโปรไฟล์ (Edit Mode) ---
  if (isEditing) {
    return (
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <ScrollView style={styles.container}>
          <View style={styles.editHeader}>
            <TouchableOpacity onPress={() => setIsEditing(false)}>
              <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowConfirmModal(true)}>
              <Text style={styles.saveText}>บันทึก</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.profileImageSection}>
            <Image source={{ uri: 'https://www.facebook.com/groups/680193276183859/posts/1359304971606016/' }} style={styles.editProfilePic} />
            <TouchableOpacity>
              <Text style={styles.changePicText}>เลือกรูปภาพใหม่</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>ข้อมูลทั่วไป</Text>

            <View style={styles.rowInputs}>
              <View style={[styles.inputBox, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.inputLabel}>ชื่อ</Text>
                <TextInput style={styles.inputText} value={profile.firstName} onChangeText={(text) => setProfile({ ...profile, firstName: text })} />
              </View>
              <View style={[styles.inputBox, { flex: 1 }]}>
                <Text style={styles.inputLabel}>นามสกุล</Text>
                <TextInput style={styles.inputText} value={profile.lastName} onChangeText={(text) => setProfile({ ...profile, lastName: text })} />
              </View>
            </View>

            <View style={styles.rowInputs}>
              <View style={[styles.inputBox, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.inputLabel}>น้ำหนัก</Text>
                <TextInput style={styles.inputText} value={profile.weight} keyboardType="numeric" onChangeText={(text) => setProfile({ ...profile, weight: text })} />
              </View>
              <View style={[styles.inputBox, { flex: 1 }]}>
                <Text style={styles.inputLabel}>ส่วนสูง</Text>
                <TextInput style={styles.inputText} value={profile.height} keyboardType="numeric" onChangeText={(text) => setProfile({ ...profile, height: text })} />
              </View>
            </View>

            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>เลือกวันเกิด</Text>
              <View style={styles.datePickerRow}>
                <TextInput style={styles.inputText} value={profile.birthDate} onChangeText={(text) => setProfile({ ...profile, birthDate: text })} />
                <Ionicons name="calendar-outline" size={20} color="#555" />
              </View>
            </View>

            <TouchableOpacity style={styles.inputBox} onPress={() => openPicker('gender', ['ชาย', 'หญิง', 'ไม่ระบุ'])}>
              <Text style={styles.inputLabel}>เพศ</Text>
              <View style={styles.datePickerRow}>
                <Text style={styles.inputText}>{profile.gender}</Text>
                <Ionicons name="caret-down" size={16} color="#888" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.inputBox} onPress={() => openPicker('bloodType', ['A', 'B', 'AB', 'O', 'ไม่ทราบ'])}>
              <Text style={styles.inputLabel}>กรุ๊ปเลือด</Text>
              <View style={styles.datePickerRow}>
                <Text style={styles.inputText}>{profile.bloodType}</Text>
                <Ionicons name="caret-down" size={16} color="#888" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.inputBox} onPress={() => openPicker('organDonor', ['ฉันเป็นผู้บริจาคอวัยวะ', 'ฉันไม่ใช่ผู้บริจาคอวัยวะ'])}>
              <Text style={styles.inputLabel}>สถานะการบริจาคอวัยวะ</Text>
              <View style={styles.datePickerRow}>
                <Text style={styles.inputText}>{profile.organDonor}</Text>
                <Ionicons name="caret-down" size={16} color="#888" />
              </View>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>ข้อมูลเกี่ยวกับฉัน</Text>

            <View style={[styles.inputBox, { height: 100 }]}>
              <Text style={styles.inputLabel}>โรคประจำตัว / ข้อมูลเพิ่มเติม</Text>
              <TextInput
                style={[styles.inputText, { textAlignVertical: 'top', marginTop: 5 }]}
                multiline={true}
                value={profile.aboutMe}
                onChangeText={(text) => setProfile({ ...profile, aboutMe: text })}
              />
            </View>

            {/* 💡 กดเพื่อเปิดแผนที่ในโหมดแก้ไข */}
            <Text style={styles.sectionTitle}>ที่อยู่</Text>
            <TouchableOpacity style={styles.inputBox} onPress={() => setShowMapModal(true)}>
              <Text style={styles.inputLabel}>แตะเพื่อเปิดแผนที่และปักหมุด</Text>
              <View style={styles.datePickerRow}>
                <Text style={[styles.inputText, {color: '#007AFF'}]}>จัดการที่อยู่ปัจจุบัน</Text>
                <Ionicons name="map" size={20} color="#007AFF" />
              </View>
            </TouchableOpacity>

          </View>
        </ScrollView>

        {/* Modal ต่างๆ (Dropdown & Confirm) */}
        <Modal visible={showPickerModal} animationType="fade" transparent={true}>
          <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowPickerModal(false)}>
            <View style={styles.pickerContent}>
              <FlatList
                data={pickerData}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.pickerItem} onPress={() => selectPickerValue(item)}>
                    <Text style={styles.pickerItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </TouchableOpacity>
        </Modal>

        <Modal visible={showConfirmModal} animationType="fade" transparent={true}>
          <View style={styles.modalOverlay}>
            <View style={styles.confirmBox}>
              <Text style={styles.confirmTitle}>ยืนยันการแก้ไขข้อมูลหรือไม่</Text>
              <TouchableOpacity style={styles.confirmBtn} onPress={confirmSave}>
                <Text style={styles.confirmBtnText}>ยืนยันการแก้ไข</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowConfirmModal(false)}>
                <Text style={styles.cancelBtnText}>ยกเลิก</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* 💡 Modal แผนที่ถูกนำมาใช้ซ้ำทั้งตอน Edit และ View */}
        {renderMapModal()}

      </View>
    );
  }

  // --- ฟังก์ชันสำหรับสร้างหน้าต่างแผนที่ (Pop-up Map) ---
  function renderMapModal() {
    return (
      <Modal visible={showMapModal} animationType="slide" transparent={true}>
        <View style={styles.modalOverlaySlide}>
          <View style={[styles.modalContent, { height: '80%' }]}>
            <Text style={styles.modalTitle}>เลือกที่อยู่ของคุณ (แตะเพื่อปักหมุด)</Text>

            <View style={styles.mapContainer}>
              {Platform.OS === 'web' ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#eee' }}>
                  <Ionicons name="map" size={40} color="#ccc" />
                  <Text style={{ marginTop: 10, color: '#888' }}>แผนที่ไม่รองรับการแสดงผลบนเว็บ</Text>
                  <Text style={{ color: '#888' }}>กรุณาทดสอบบนแอป Expo Go</Text>
                </View>
              ) : (
                <MapView
                  style={styles.map}
                  initialRegion={{
                    latitude: profile.coordinate.latitude,
                    longitude: profile.coordinate.longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                  }}
                  onPress={handleMapPress}
                >
                  {profile.coordinate && <Marker coordinate={profile.coordinate} />}
                </MapView>
              )}
            </View>

            <TouchableOpacity style={styles.confirmBtn} onPress={() => setShowMapModal(false)}>
              <Text style={styles.confirmBtnText}>ยืนยันที่อยู่</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  }

  // --- 2. โหมดดูโปรไฟล์ปกติ (View Mode) ---
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView style={styles.container}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#F5A623" />
          <Text style={styles.backText}>กลับหน้าหลัก</Text>
        </TouchableOpacity>

        <View style={styles.headerContainerView}>
          <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }} style={styles.profilePic} />
          <View style={styles.headerInfo}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.pageTitle}>โปรไฟล์</Text>
              <TouchableOpacity onPress={() => setIsEditing(true)}>
                <Text style={styles.editText}>แก้ไขโปรไฟล์</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.infoText}>ชื่อ : {profile.firstName} {profile.lastName}</Text>
            <Text style={styles.infoText}>เบอร์โทร : {profile.phone}</Text>
          </View>
        </View>

        <View style={styles.orangeCard}>
          <Text style={styles.cardText}>อายุ 20 ปี | กรุ๊ปเลือด {profile.bloodType}</Text>
          <Text style={styles.cardText}>น้ำหนัก {profile.weight} กก. | ส่วนสูง {profile.height} ซม.</Text>
          <Text style={styles.cardText}>เพศ: {profile.gender}</Text>
          <Text style={styles.cardText}>ข้อมูลเพิ่มเติม: {profile.aboutMe}</Text>
          <View style={styles.divider} />
          <Text style={styles.cardText}>{profile.organDonor}</Text>
        </View>

        {/* 💡 กดการ์ดที่อยู่ แล้วจะเปิด Modal แผนที่ */}
        <TouchableOpacity style={styles.actionCard} onPress={() => setShowMapModal(true)}>
          <Ionicons name="map-outline" size={24} color="#555" />
          <View style={{ marginLeft: 15, flex: 1 }}>
            <Text style={styles.actionTitle}>ที่อยู่</Text>
            <Text style={styles.actionSub}>กดเพื่อปักหมุดที่อยู่ปัจจุบันของคุณ</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>

        {/* กดการ์ดเบอร์ฉุกเฉิน เปิด Modal ฉุกเฉิน */}
        <TouchableOpacity style={styles.actionCard} onPress={() => setShowEmergencyModal(true)}>
          <Ionicons name="call-outline" size={24} color="#555" />
          <View style={{ marginLeft: 15, flex: 1 }}>
            <Text style={styles.actionTitle}>รายชื่อติดต่อฉุกเฉิน</Text>
            <Text style={styles.actionSub}>{profile.emergencyContact.name} ({profile.emergencyContact.phone})</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
      </ScrollView>

      {/* เรียกใช้งาน Modal แผนที่ */}
      {renderMapModal()}

      {/* Modal เลือกเบอร์ติดต่อฉุกเฉิน */}
      <Modal visible={showEmergencyModal} animationType="slide" transparent={true}>
        <View style={styles.modalOverlaySlide}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>เลือกเบอร์ติดต่อฉุกเฉินที่ต้องการ</Text>
            <FlatList
              data={emergencyOptions}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.contactItem} onPress={() => {
                  setProfile({ ...profile, emergencyContact: item });
                  setShowEmergencyModal(false);
                }}>
                  <Ionicons name={item.icon} size={30} color="#F5A623" />
                  <View style={{ marginLeft: 15 }}>
                    <Text style={styles.contactName}>{item.name}</Text>
                    <Text style={styles.contactDesc}>{item.desc}</Text>
                  </View>
                  <Text style={styles.contactPhone}>{item.phone}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity style={styles.closeModalBtn} onPress={() => setShowEmergencyModal(false)}>
              <Text style={styles.closeModalText}>ยกเลิก</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },

  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  backText: { color: '#F5A623', fontSize: 16, fontWeight: 'bold', marginLeft: 5 },
  headerContainerView: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  profilePic: { width: 70, height: 70, borderRadius: 35, marginRight: 15 },
  headerInfo: { flex: 1 },
  pageTitle: { fontSize: 22, fontWeight: 'bold' },
  editText: { color: '#007AFF', fontSize: 14, fontWeight: 'bold' },
  infoText: { fontSize: 14, color: '#666', marginTop: 3 },
  orangeCard: { backgroundColor: '#F5A623', borderRadius: 15, padding: 20, marginBottom: 20 },
  cardText: { color: '#fff', fontSize: 15, marginBottom: 5 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.3)', marginVertical: 10 },
  actionCard: { flexDirection: 'row', alignItems: 'center', padding: 18, backgroundColor: '#f9f9f9', borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#eee' },
  actionTitle: { fontSize: 16, color: '#333', fontWeight: 'bold' },
  actionSub: { fontSize: 13, color: '#888', marginTop: 2 },

  editHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  saveText: { color: '#007AFF', fontSize: 16, fontWeight: 'bold' },
  profileImageSection: { alignItems: 'center', marginBottom: 20 },
  editProfilePic: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#eee', marginBottom: 10 },
  changePicText: { color: '#007AFF', fontSize: 14 },
  formSection: { paddingBottom: 50 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 15, marginTop: 10 },
  rowInputs: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },

  inputBox: { backgroundColor: '#f5f5f5', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#e0e0e0', marginBottom: 15 },
  inputLabel: { fontSize: 12, color: '#888', marginBottom: 2 },
  inputText: { fontSize: 16, color: '#333', padding: 0 },
  datePickerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },

  // สไตล์สำหรับแผนที่แบบ Modal
  mapContainer: { flex: 1, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#e0e0e0', marginBottom: 20 },
  map: { width: '100%', height: '100%' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  pickerContent: { backgroundColor: '#fff', width: '80%', borderRadius: 12, overflow: 'hidden' },
  pickerItem: { paddingVertical: 15, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee' },
  pickerItemText: { fontSize: 16, color: '#333' },

  confirmBox: { backgroundColor: '#fff', width: '80%', borderRadius: 16, padding: 25, alignItems: 'center' },
  confirmTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 25, textAlign: 'center' },
  confirmBtn: { backgroundColor: '#F5A623', width: '100%', paddingVertical: 14, borderRadius: 25, alignItems: 'center', marginBottom: 12 },
  confirmBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cancelBtn: { backgroundColor: '#ccc', width: '100%', paddingVertical: 14, borderRadius: 25, alignItems: 'center' },
  cancelBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

  modalOverlaySlide: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '80%' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  contactItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  contactName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  contactDesc: { fontSize: 13, color: '#888' },
  contactPhone: { position: 'absolute', right: 10, fontSize: 16, color: '#007AFF', fontWeight: 'bold' },
  closeModalBtn: { marginTop: 20, padding: 15, backgroundColor: '#eee', borderRadius: 10, alignItems: 'center' },
  closeModalText: { fontSize: 16, fontWeight: 'bold', color: '#333' }
});