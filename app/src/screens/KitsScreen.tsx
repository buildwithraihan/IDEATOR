import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { getDelegates, distributeKit } from '../services/api';

const mockData = [
  { id: '1', name: 'Rahul Sharma',  ticket_type: 'VIP',     kit_received: true  },
  { id: '2', name: 'Priya Mehta',   ticket_type: 'General', kit_received: false },
  { id: '3', name: 'Amit Kumar',    ticket_type: 'Speaker', kit_received: false },
  { id: '4', name: 'Sneha Patel',   ticket_type: 'General', kit_received: true  },
  { id: '5', name: 'Vikram Singh',  ticket_type: 'VIP',     kit_received: false },
];

export default function KitsScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [data, setData] = useState(mockData);
  const [loading, setLoading] = useState<string | null>(null);

  const filtered = data.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDistribute = async (id: string, name: string) => {
    Alert.alert('Distribute Kit', `Mark kit as distributed for ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Confirm', onPress: async () => {
          setLoading(id);
          try {
            await distributeKit(id);
            setData(prev => prev.map(d => d.id === id ? { ...d, kit_received: true } : d));
            Alert.alert('✓ Done', 'Kit marked as distributed');
          } catch (e: any) {
            Alert.alert('Error', e?.response?.data?.message || 'Failed');
          } finally {
            setLoading(null);
          }
        },
      },
    ]);
  };

  const distributed = data.filter(d => d.kit_received).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kit Distribution</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Scanner')} style={styles.scanBtn}>
          <Ionicons name="qr-code" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Summary */}
      <View style={styles.summaryRow}>
        {[
          { label: 'Total',       value: data.length,              color: Colors.accent },
          { label: 'Distributed', value: distributed,              color: Colors.success },
          { label: 'Pending',     value: data.length - distributed, color: Colors.warning },
        ].map(s => (
          <View key={s.label} style={[styles.summaryCard, { borderLeftColor: s.color }]}>
            <Text style={[styles.summaryValue, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.summaryLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Search */}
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
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.ticket_type}</Text>
              </View>
            </View>
            {item.kit_received ? (
              <View style={styles.doneBadge}>
                <Ionicons name="checkmark-circle" size={14} color={Colors.success} />
                <Text style={[styles.doneText, { color: Colors.success }]}> Done</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => handleDistribute(item.id, item.name)}
                disabled={loading === item.id}
              >
                <Text style={styles.actionBtnText}>
                  {loading === item.id ? '...' : 'Distribute'}
                </Text>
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
  badge: { backgroundColor: Colors.accent + '20', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start', marginTop: 4 },
  badgeText: { color: Colors.accent, fontSize: 11, fontWeight: '600' },
  doneBadge: { flexDirection: 'row', alignItems: 'center' },
  doneText: { fontSize: 12, fontWeight: '600' },
  actionBtn: { backgroundColor: Colors.primary, borderRadius: 8, paddingVertical: 8, paddingHorizontal: 14 },
  actionBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
