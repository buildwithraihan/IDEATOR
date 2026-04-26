import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { createEvent, generateQRCodes } from '../services/api';

const AdminCard = ({ icon, title, desc, color, onPress }: any) => (
  <TouchableOpacity style={styles.adminCard} onPress={onPress} activeOpacity={0.8}>
    <View style={[styles.adminIcon, { backgroundColor: color + '20' }]}>
      <Ionicons name={icon} size={24} color={color} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.adminCardTitle}>{title}</Text>
      <Text style={styles.adminCardDesc}>{desc}</Text>
    </View>
    <Ionicons name="chevron-forward" size={16} color={Colors.textSecondary} />
  </TouchableOpacity>
);

export default function AdminScreen({ navigation }: any) {
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateEvent = async () => {
    if (!eventName || !eventDate) return Alert.alert('Error', 'Fill in event name and date');
    setLoading(true);
    try {
      await createEvent({ event_name: eventName, event_date: eventDate });
      Alert.alert('Success', 'Event created successfully');
      setEventName(''); setEventDate('');
    } catch (e: any) {
      Alert.alert('Error', e?.response?.data?.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Admin Panel</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Analytics Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Analytics Overview</Text>
        <View style={styles.analyticsGrid}>
          {[
            { label: 'Total Delegates', value: '450', color: Colors.accent },
            { label: 'Checked In', value: '312', color: Colors.success },
            { label: 'Kits Issued', value: '275', color: '#8B5CF6' },
            { label: 'Coupons Used', value: '198', color: Colors.warning },
          ].map((item) => (
            <View key={item.label} style={[styles.analyticsCard, { borderLeftColor: item.color }]}>
              <Text style={[styles.analyticsValue, { color: item.color }]}>{item.value}</Text>
              <Text style={styles.analyticsLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Create Event */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Create Event</Text>
        <View style={styles.card}>
          <Text style={styles.inputLabel}>Event Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Tech Summit 2026"
            placeholderTextColor={Colors.textSecondary}
            value={eventName}
            onChangeText={setEventName}
          />
          <Text style={styles.inputLabel}>Event Date</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={Colors.textSecondary}
            value={eventDate}
            onChangeText={setEventDate}
          />
          <TouchableOpacity style={styles.createBtn} onPress={handleCreateEvent} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.createBtnText}>Create Event</Text>}
          </TouchableOpacity>
        </View>
      </View>

      {/* Admin Actions */}
      <View style={[styles.section, { marginBottom: 30 }]}>
        <Text style={styles.sectionTitle}>Management</Text>
        <AdminCard
          icon="cloud-upload"
          title="Upload Delegate CSV"
          desc="Bulk import delegates from CSV file"
          color={Colors.success}
          onPress={() => Alert.alert('Upload CSV', 'Select a CSV file to upload delegates')}
        />
        <AdminCard
          icon="qr-code"
          title="Generate QR Codes"
          desc="Generate QR codes for all delegates"
          color={Colors.accent}
          onPress={() => generateQRCodes('current').then(() => Alert.alert('Done', 'QR codes generated')).catch(() => {})}
        />
        <AdminCard
          icon="people"
          title="Staff Management"
          desc="Add and manage staff accounts"
          color="#8B5CF6"
          onPress={() => Alert.alert('Staff Management', 'Coming soon')}
        />
        <AdminCard
          icon="settings"
          title="Event Settings"
          desc="Configure event parameters"
          color={Colors.warning}
          onPress={() => Alert.alert('Settings', 'Coming soon')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary, padding: 20, paddingTop: 54,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  section: { padding: 16, paddingBottom: 0 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  analyticsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  analyticsCard: {
    width: '47%', backgroundColor: Colors.cardBg, borderRadius: 12,
    padding: 14, borderLeftWidth: 4,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  analyticsValue: { fontSize: 24, fontWeight: '800' },
  analyticsLabel: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  card: {
    backgroundColor: Colors.cardBg, borderRadius: 14, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  inputLabel: { fontSize: 12, fontWeight: '600', color: Colors.textSecondary, marginBottom: 6 },
  input: {
    backgroundColor: Colors.background, borderRadius: 10, padding: 12,
    fontSize: 14, color: Colors.textPrimary, marginBottom: 12,
    borderWidth: 1, borderColor: Colors.border,
  },
  createBtn: {
    backgroundColor: Colors.primary, borderRadius: 12,
    paddingVertical: 14, alignItems: 'center',
  },
  createBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  adminCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.cardBg, borderRadius: 14, padding: 14, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  adminIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  adminCardTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  adminCardDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
});
