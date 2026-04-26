import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

interface Delegate {
  id: string;
  name: string;
  email: string;
  phone: string;
  ticket_type: string;
  registration_status: boolean;
  entry_status: boolean;
  kit_received: boolean;
  lunch_used: boolean;
  dinner_used: boolean;
}

interface Props {
  delegate: Delegate;
  onPress: () => void;
}

const StatusBadge = ({ label, active }: { label: string; active: boolean }) => (
  <View style={[styles.badge, { backgroundColor: active ? Colors.success + '20' : Colors.error + '15' }]}>
    <Text style={[styles.badgeText, { color: active ? Colors.success : Colors.error }]}>{label}</Text>
  </View>
);

export default function DelegateCard({ delegate, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{delegate.name.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{delegate.name}</Text>
        <Text style={styles.sub}>{delegate.email}</Text>
        <Text style={styles.sub}>{delegate.phone}</Text>
        <View style={styles.badges}>
          <StatusBadge label={delegate.ticket_type} active={true} />
          <StatusBadge label={delegate.registration_status ? 'Registered' : 'Pending'} active={delegate.registration_status} />
        </View>
      </View>
      <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBg,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 18 },
  info: { flex: 1 },
  name: { fontWeight: '700', fontSize: 15, color: Colors.textPrimary },
  sub: { fontSize: 12, color: Colors.textSecondary, marginTop: 1 },
  badges: { flexDirection: 'row', gap: 6, marginTop: 6 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '600' },
});
