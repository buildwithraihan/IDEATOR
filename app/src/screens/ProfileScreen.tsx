import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { getStoredUser, signOut } from '../services/auth';

const MenuItem = ({ icon, label, onPress, color = Colors.textPrimary }: any) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.menuIcon, { backgroundColor: color + '15' }]}>
      <Ionicons name={icon} size={18} color={color} />
    </View>
    <Text style={[styles.menuLabel, { color }]}>{label}</Text>
    <Ionicons name="chevron-forward" size={16} color={Colors.textSecondary} />
  </TouchableOpacity>
);

export default function ProfileScreen({ navigation }: any) {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    getStoredUser().then(setUser);
  }, []);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout', style: 'destructive',
        onPress: async () => { await signOut(); navigation.replace('Login'); },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      {/* User Card */}
      <View style={styles.userCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0)?.toUpperCase() ?? 'U'}</Text>
        </View>
        <Text style={styles.userName}>{user?.name ?? 'Staff Member'}</Text>
        <Text style={styles.userEmail}>{user?.email ?? ''}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>{user?.role?.toUpperCase() ?? 'STAFF'}</Text>
        </View>
      </View>

      {/* Event Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Assigned Event</Text>
        <View style={styles.eventRow}>
          <Ionicons name="calendar" size={16} color={Colors.accent} />
          <Text style={styles.eventText}>  Tech Summit 2026</Text>
        </View>
      </View>

      {/* Menu */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <MenuItem icon="lock-closed" label="Change Password" color={Colors.accent} onPress={() => {}} />
        <MenuItem icon="help-circle" label="Help & Support" color={Colors.warning} onPress={() => {}} />
        {user?.role === 'admin' && (
          <MenuItem icon="settings" label="Admin Panel" color="#8B5CF6" onPress={() => navigation.navigate('Admin')} />
        )}
        <MenuItem icon="log-out" label="Logout" color={Colors.error} onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, padding: 20, paddingTop: 54 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '800' },
  userCard: {
    backgroundColor: Colors.primary, alignItems: 'center',
    paddingBottom: 28, paddingTop: 10,
  },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: Colors.accent, alignItems: 'center', justifyContent: 'center', marginBottom: 10,
  },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '800' },
  userName: { color: '#fff', fontSize: 18, fontWeight: '700' },
  userEmail: { color: 'rgba(255,255,255,0.6)', fontSize: 13, marginTop: 2 },
  roleBadge: {
    backgroundColor: Colors.accent + '30', borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 4, marginTop: 8,
  },
  roleText: { color: Colors.accent, fontWeight: '700', fontSize: 11, letterSpacing: 1 },
  section: { padding: 16, paddingBottom: 0 },
  sectionTitle: { fontSize: 12, fontWeight: '700', color: Colors.textSecondary, marginBottom: 10, letterSpacing: 0.5 },
  eventRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.cardBg, borderRadius: 12, padding: 14, marginBottom: 16,
  },
  eventText: { fontSize: 14, color: Colors.textPrimary, fontWeight: '600' },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.cardBg, borderRadius: 12, padding: 14, marginBottom: 8,
  },
  menuIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '600' },
});
