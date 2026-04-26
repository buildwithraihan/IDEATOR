import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { redeemCoupon } from '../services/api';

const mockData = [
  { id: '1', name: 'Rahul Sharma',  ticket_type: 'VIP',     lunch_used: true,  dinner_used: false },
  { id: '2', name: 'Priya Mehta',   ticket_type: 'General', lunch_used: false, dinner_used: false },
  { id: '3', name: 'Amit Kumar',    ticket_type: 'Speaker', lunch_used: true,  dinner_used: true  },
  { id: '4', name: 'Sneha Patel',   ticket_type: 'General', lunch_used: true,  dinner_used: false },
  { id: '5', name: 'Vikram Singh',  ticket_type: 'VIP',     lunch_used: false, dinner_used: false },
];

export default function CouponsScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [data, setData] = useState(mockData);
  const [loading, setLoading] = useState<string | null>(null);

  const filtered = data.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  const handleRedeem = (id: string, name: string, type: 'lunch' | 'dinner') => {
    Alert.alert(`Redeem ${type}`, `Redeem ${type} coupon for ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Redeem', onPress: async () => {
          setLoading(`${id}-${type}`);
          try {
            await redeemCoupon(id, type);
            setData(prev => prev.map(d =>
              d.id === id ? { ...d, [`${type}_used`]: true } : d
            ));
            Alert.alert('✓ Done', `${type.charAt(0).toUpperCase() + type.slice(1)} coupon redeemed`);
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
        <Text style={styles.headerTitle}>Food Coupons</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Scanner')} style={styles.scanBtn}>
          <Ionicons name="qr-code" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Summary */}
      <View style={styles.summaryRow}>
        {[
          { label: 'Lunch Used',   value: data.filter(d => d.lunch_used).length,  color: Colors.warning },
          { label: 'Dinner Used',  value: data.filter(d => d.dinner_used).length, color: '#EC4899' },
          { label: 'Remaining',    value: data.filter(d => !d.lunch_used).length, color: Colors.accent },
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
            <View style={{ gap: 6 }}>
              {item.lunch_used ? (
                <View style={[styles.chip, { backgroundColor: Colors.success + '20' }]}>
                  <Text style={[styles.chipText, { color: Colors.success }]}>✓ Lunch</Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={[styles.chip, { backgroundColor: Colors.warning + '20' }]}
                  onPress={() => handleRedeem(item.id, item.name, 'lunch')}
                  disabled={loading === `${item.id}-lunch`}
                >
                  <Text style={[styles.chipText, { color: Colors.warning }]}>
                    {loading === `${item.id}-lunch` ? '...' : '🍽 Lunch'}
                  </Text>
                </TouchableOpacity>
              )}
              {item.dinner_used ? (
                <View style={[styles.chip, { backgroundColor: Colors.success + '20' }]}>
                  <Text style={[styles.chipText, { color: Colors.success }]}>✓ Dinner</Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={[styles.chip, { backgroundColor: '#EC489920' }]}
                  onPress={() => handleRedeem(item.id, item.name, 'dinner')}
                  disabled={loading === `${item.id}-dinner`}
                >
                  <Text style={[styles.chipText, { color: '#EC4899' }]}>
                    {loading === `${item.id}-dinner` ? '...' : '🌙 Dinner'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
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
  chip: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, alignItems: 'center' },
  chipText: { fontSize: 11, fontWeight: '700' },
});
