import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import ActionButton from '../components/ActionButton';
import { confirmRegistration, grantEntry, distributeKit, redeemCoupon } from '../services/api';

const InfoRow = ({ icon, label, value }: any) => (
  <View style={styles.infoRow}>
    <Ionicons name={icon} size={16} color={Colors.accent} style={{ marginRight: 10 }} />
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const StatusChip = ({ label, active }: { label: string; active: boolean }) => (
  <View style={[styles.chip, { backgroundColor: active ? Colors.success + '20' : Colors.error + '15' }]}>
    <Ionicons name={active ? 'checkmark-circle' : 'close-circle'} size={14} color={active ? Colors.success : Colors.error} />
    <Text style={[styles.chipText, { color: active ? Colors.success : Colors.error }]}> {label}</Text>
  </View>
);

export default function DelegateDetailsScreen({ route, navigation }: any) {
  const [delegate, setDelegate] = useState(route.params?.delegate);
  const [loading, setLoading] = useState<string | null>(null);

  const handle = async (action: string, fn: () => Promise<any>) => {
    setLoading(action);
    try {
      const res = await fn();
      setDelegate(res.data.delegate);
      Alert.alert('Success', res.data.message);
    } catch (e: any) {
      Alert.alert('Action Failed', e?.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(null);
    }
  };

  if (!delegate) return null;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delegate Profile</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{delegate.name?.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.delegateName}>{delegate.name}</Text>
        <Text style={styles.delegateId}>ID: {delegate.id}</Text>
        <View style={[styles.ticketBadge]}>
          <Text style={styles.ticketText}>{delegate.ticket_type}</Text>
        </View>
      </View>

      {/* Info */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Contact Information</Text>
        <InfoRow icon="mail" label="Email" value={delegate.email} />
        <InfoRow icon="call" label="Phone" value={delegate.phone} />
      </View>

      {/* Status */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Status Overview</Text>
        <View style={styles.chipRow}>
          <StatusChip label="Registered" active={delegate.registration_status} />
          <StatusChip label="Entry" active={delegate.entry_status} />
          <StatusChip label="Kit" active={delegate.kit_received} />
          <StatusChip label="Lunch" active={delegate.lunch_used} />
          <StatusChip label="Dinner" active={delegate.dinner_used} />
        </View>
      </View>

      {/* Actions */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Actions</Text>

        {!delegate.registration_status ? (
          <ActionButton
            label="✔ Confirm Registration"
            color={Colors.success}
            loading={loading === 'register'}
            onPress={() => handle('register', () => confirmRegistration(delegate.id))}
          />
        ) : (
          <View style={styles.doneRow}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
            <Text style={[styles.doneText, { color: Colors.success }]}> Already Registered</Text>
          </View>
        )}

        {!delegate.entry_status ? (
          <ActionButton
            label="✔ Grant Entry"
            color={Colors.accent}
            loading={loading === 'entry'}
            onPress={() => handle('entry', () => grantEntry(delegate.id))}
          />
        ) : (
          <View style={styles.doneRow}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.accent} />
            <Text style={[styles.doneText, { color: Colors.accent }]}> Entry Already Granted</Text>
          </View>
        )}

        {!delegate.kit_received ? (
          <ActionButton
            label="✔ Mark Kit Distributed"
            color="#8B5CF6"
            loading={loading === 'kit'}
            onPress={() => handle('kit', () => distributeKit(delegate.id))}
          />
        ) : (
          <View style={styles.doneRow}>
            <Ionicons name="close-circle" size={18} color={Colors.error} />
            <Text style={[styles.doneText, { color: Colors.error }]}> Kit Already Collected</Text>
          </View>
        )}

        {!delegate.lunch_used ? (
          <ActionButton
            label="✔ Redeem Lunch Coupon"
            color={Colors.warning}
            loading={loading === 'lunch'}
            onPress={() => handle('lunch', () => redeemCoupon(delegate.id, 'lunch'))}
          />
        ) : (
          <View style={styles.doneRow}>
            <Ionicons name="close-circle" size={18} color={Colors.error} />
            <Text style={[styles.doneText, { color: Colors.error }]}> Lunch Coupon Already Used</Text>
          </View>
        )}

        {!delegate.dinner_used ? (
          <ActionButton
            label="✔ Redeem Dinner Coupon"
            color="#EC4899"
            loading={loading === 'dinner'}
            onPress={() => handle('dinner', () => redeemCoupon(delegate.id, 'dinner'))}
          />
        ) : (
          <View style={styles.doneRow}>
            <Ionicons name="close-circle" size={18} color={Colors.error} />
            <Text style={[styles.doneText, { color: Colors.error }]}> Dinner Coupon Already Used</Text>
          </View>
        )}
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
  avatarSection: { backgroundColor: Colors.primary, alignItems: 'center', paddingBottom: 28, paddingTop: 10 },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: Colors.accent, alignItems: 'center', justifyContent: 'center', marginBottom: 10,
  },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '800' },
  delegateName: { color: '#fff', fontSize: 20, fontWeight: '700' },
  delegateId: { color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 2 },
  ticketBadge: {
    backgroundColor: Colors.accent + '30', borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 4, marginTop: 8,
  },
  ticketText: { color: Colors.accent, fontWeight: '600', fontSize: 12 },
  card: {
    backgroundColor: Colors.cardBg, borderRadius: 16, margin: 16, marginBottom: 0, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  cardTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginBottom: 14 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  infoLabel: { flex: 1, fontSize: 13, color: Colors.textSecondary },
  infoValue: { fontSize: 13, color: Colors.textPrimary, fontWeight: '500' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  chipText: { fontSize: 12, fontWeight: '600' },
  doneRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  doneText: { fontSize: 14, fontWeight: '600' },
});
