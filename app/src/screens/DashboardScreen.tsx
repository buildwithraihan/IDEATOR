import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import StatCard from '../components/StatCard';
import { getDashboardStats } from '../services/api';

interface Stats {
  total_delegates: number;
  registered: number;
  entry_scans: number;
  kits_distributed: number;
  coupons_redeemed: number;
}

const QuickAction = ({ icon, label, onPress, color }: any) => (
  <TouchableOpacity style={[styles.quickAction, { borderColor: color + '40' }]} onPress={onPress} activeOpacity={0.8}>
    <View style={[styles.qaIcon, { backgroundColor: color + '20' }]}>
      <Ionicons name={icon} size={22} color={color} />
    </View>
    <Text style={styles.qaLabel}>{label}</Text>
  </TouchableOpacity>
);

export default function DashboardScreen({ navigation }: any) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    try {
      const res = await getDashboardStats();
      setStats(res.data);
    } catch {
      // use mock data for demo
      setStats({ total_delegates: 450, registered: 312, entry_scans: 289, kits_distributed: 275, coupons_redeemed: 198 });
    }
  };

  useEffect(() => { fetchStats(); }, []);

  const onRefresh = async () => { setRefreshing(true); await fetchStats(); setRefreshing(false); };

  return (
    <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>IDEATOR Control</Text>
          <Text style={styles.subGreeting}>Event Operations Dashboard</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Event Banner */}
      <View style={styles.eventBanner}>
        <Ionicons name="calendar" size={18} color={Colors.accent} />
        <Text style={styles.eventName}>  Tech Summit 2026 — Live</Text>
        <View style={styles.liveDot} />
      </View>

      {/* Stats Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Event Overview</Text>
        <View style={styles.statsGrid}>
          <StatCard title="Total Delegates" value={stats?.total_delegates ?? '—'} icon="people" color={Colors.accent} />
          <StatCard title="Registered" value={stats?.registered ?? '—'} icon="checkmark-circle" color={Colors.success} />
          <StatCard title="Entry Scans" value={stats?.entry_scans ?? '—'} icon="scan" color={Colors.warning} />
          <StatCard title="Kits Distributed" value={stats?.kits_distributed ?? '—'} icon="bag" color="#8B5CF6" />
          <StatCard title="Coupons Used" value={stats?.coupons_redeemed ?? '—'} icon="restaurant" color="#EC4899" />
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickGrid}>
          <QuickAction icon="qr-code"    label="Scan QR"    color={Colors.accent}  onPress={() => navigation.navigate('Scanner')} />
          <QuickAction icon="search"     label="Search"     color={Colors.success} onPress={() => navigation.navigate('Delegates')} />
          <QuickAction icon="bag"        label="Kits"       color="#8B5CF6"        onPress={() => navigation.navigate('Kits')} />
          <QuickAction icon="restaurant" label="Coupons"    color={Colors.warning} onPress={() => navigation.navigate('Coupons')} />
          <QuickAction icon="enter"      label="Entry"      color="#10B981"        onPress={() => navigation.navigate('Entry')} />
          <QuickAction icon="bar-chart"  label="Analytics"  color="#EC4899"        onPress={() => navigation.navigate('Admin')} />
        </View>
      </View>

      {/* Recent Activity */}
      <View style={[styles.section, { marginBottom: 30 }]}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {[
          { icon: 'checkmark-circle', color: Colors.success, text: 'Rahul Sharma — Registered', time: '2 min ago' },
          { icon: 'scan', color: Colors.accent, text: 'Priya Mehta — Entry Granted', time: '5 min ago' },
          { icon: 'bag', color: '#8B5CF6', text: 'Amit Kumar — Kit Distributed', time: '8 min ago' },
          { icon: 'restaurant', color: '#EC4899', text: 'Sneha Patel — Lunch Redeemed', time: '12 min ago' },
        ].map((item, i) => (
          <View key={i} style={styles.activityRow}>
            <View style={[styles.activityIcon, { backgroundColor: item.color + '20' }]}>
              <Ionicons name={item.icon as any} size={16} color={item.color} />
            </View>
            <Text style={styles.activityText}>{item.text}</Text>
            <Text style={styles.activityTime}>{item.time}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary, padding: 20, paddingTop: 54,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  greeting: { color: '#fff', fontSize: 20, fontWeight: '800' },
  subGreeting: { color: Colors.accent, fontSize: 12, marginTop: 2 },
  notifBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center',
  },
  eventBanner: {
    backgroundColor: Colors.darkCard, flexDirection: 'row', alignItems: 'center',
    padding: 12, paddingHorizontal: 20,
  },
  eventName: { color: '#fff', fontSize: 13, fontWeight: '600', flex: 1 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.success },
  section: { padding: 20, paddingBottom: 0 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 14 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  quickAction: {
    width: '47%', backgroundColor: Colors.cardBg, borderRadius: 14,
    padding: 16, alignItems: 'center', borderWidth: 1,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 2,
  },
  qaIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  qaLabel: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  activityRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBg,
    borderRadius: 12, padding: 12, marginBottom: 8,
  },
  activityIcon: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  activityText: { flex: 1, fontSize: 13, color: Colors.textPrimary, fontWeight: '500' },
  activityTime: { fontSize: 11, color: Colors.textSecondary },
});
