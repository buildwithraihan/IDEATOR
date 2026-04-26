import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { grantEntry } from '../services/api';

const mockData = [
  { id: '1', name: 'Rahul Sharma',  ticket_type: 'VIP',     entry_status: true  },
  { id: '2', name: 'Priya Mehta',   ticket_type: 'General', entry_status: false },
  { id: '3', name: 'Amit Kumar',    ticket_type: 'Speaker', entry_status: true  },
  { id: '4', name: 'Sneha Patel',   ticket_type: 'General', entry_status: true  },
  { id: '5', name: 'Vikram Singh',  ticket_type: 'VIP',     entry_status: false },
];

export default function EntryScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [data, setData] = useState(mockData);
  const [loading, setLoading] = useState<string | null>(null);

  const filtered = data.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));
  const granted = data.filter(d => d.entry_status).length;

  const handleGrant = (id: string, name: string) => {
    Alert.alert('Grant Entry', `Grant entry access to ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Grant', onPress: async () => {
          setLoading(id);
          try {
            await grantEntry(id);
            setData(prev => prev.map(d => d.id === id ? { ...d, entry_status: true } : d));
            Alert.alert('✓ Access Granted', `${name} has been granted entry`);
          } catch (e: any) {
            Alert.alert('Error', e?.response?.data?.message || 'Failed');
          } finally {
            setLoading(null);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Entry Access</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Scanner')} style={styles.scanBtn}>
          <Ionicons name="qr-code" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.summaryRow}>
        {[
          { label: 'Total',       value: data.length,              color: Colors.accent },
          { label: 'Granted',     value: granted,                  color: Colors.success },
          { label: 'Pending',     value: data.length - granted,    color: Colors.error },
        ].map(s => (
          <View key={s.label} style={[styles.summaryCard, { borderLeftColor: s.color }]}>
            <Text style={[styles.summaryValue, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.summaryLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={16} color={Colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search delegate..."
          placeholderTextColor={Colors.textSecondary}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.ticket}>{item.ticket_type}</Text>
            </View>
            {item.entry_status ? (
              <View style={[styles.statusBadge, { backgroundColor: Colors.success + '20' }]}>
                <Ionicons name="checkmark-circle" size={14} color={Colors.success} />
                <Text style={[styles.statusText, { color: Colors.success }]}> Granted</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.grantBtn}
                onPress={() => handleGrant(item.id, item.name)}
                disabled={loading === item.id}
              >
                <Text style={styles.grantBtnText}>{loading === item.id ? '...' : 'Grant'}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary, padding: 20, paddingTop: 54,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  scanBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  summaryRow: { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 0 },
  summaryCard: { flex: 1, backgroundColor: Colors.cardBg, borderRadius: 12, padding: 12, borderLeftWidth: 4, elevation: 2 },
  summaryValue: { fontSize: 22, fontWeight: '800' },
  summaryLabel: { fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.cardBg, margin: 16, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 10, elevation: 2,
  },
  searchInput: { flex: 1, fontSize: 14, color: Colors.textPrimary },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.cardBg, borderRadius: 14, padding: 14, marginBottom: 10, elevation: 2,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  name: { fontWeight: '700', fontSize: 14, color: Colors.textPrimary },
  ticket: { fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  statusText: { fontSize: 12, fontWeight: '700' },
  grantBtn: { backgroundColor: Colors.success, borderRadius: 8, paddingVertical: 8, paddingHorizontal: 14 },
  grantBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
