import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { getActivityLogs } from '../services/api';

const TYPE_ICONS: Record<string, { icon: string; color: string }> = {
  registration: { icon: 'person-add', color: Colors.success },
  entry: { icon: 'scan', color: Colors.accent },
  kit: { icon: 'bag', color: '#8B5CF6' },
  lunch: { icon: 'restaurant', color: Colors.warning },
  dinner: { icon: 'moon', color: '#EC4899' },
};

const FILTERS = ['All', 'Registration', 'Entry', 'Kit', 'Coupon'];

export default function ActivityLogsScreen() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await getActivityLogs();
      setLogs(res.data);
    } catch {
      // mock data
      setLogs([
        { id: '1', type: 'registration', delegate_name: 'Rahul Sharma', staff: 'Staff A', timestamp: '10:32 AM', message: 'Registered successfully' },
        { id: '2', type: 'entry', delegate_name: 'Priya Mehta', staff: 'Staff B', timestamp: '10:35 AM', message: 'Entry granted' },
        { id: '3', type: 'kit', delegate_name: 'Amit Kumar', staff: 'Staff A', timestamp: '10:40 AM', message: 'Kit distributed' },
        { id: '4', type: 'lunch', delegate_name: 'Sneha Patel', staff: 'Staff C', timestamp: '01:15 PM', message: 'Lunch redeemed' },
        { id: '5', type: 'dinner', delegate_name: 'Vikram Singh', staff: 'Staff B', timestamp: '07:30 PM', message: 'Dinner redeemed' },
      ] as any);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLogs(); }, []);

  const filtered = activeFilter === 'All'
    ? logs
    : (logs as any[]).filter((l: any) => l.type === activeFilter.toLowerCase());

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Activity Logs</Text>
        <Text style={styles.headerSub}>Real-time event activity</Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterTab, activeFilter === f && styles.filterTabActive]}
            onPress={() => setActiveFilter(f)}
          >
            <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={Colors.accent} size="large" />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item: any) => item.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }: any) => {
            const meta = TYPE_ICONS[item.type] || { icon: 'ellipse', color: Colors.textSecondary };
            return (
              <View style={styles.logRow}>
                <View style={[styles.logIcon, { backgroundColor: meta.color + '20' }]}>
                  <Ionicons name={meta.icon as any} size={16} color={meta.color} />
                </View>
                <View style={styles.logInfo}>
                  <Text style={styles.logName}>{item.delegate_name}</Text>
                  <Text style={styles.logMsg}>{item.message}</Text>
                  <Text style={styles.logStaff}>by {item.staff}</Text>
                </View>
                <Text style={styles.logTime}>{item.timestamp}</Text>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="list-outline" size={48} color={Colors.border} />
              <Text style={styles.emptyText}>No activity found</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary, padding: 20, paddingTop: 54,
  },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '800' },
  headerSub: { color: Colors.accent, fontSize: 12, marginTop: 2 },
  filterRow: {
    flexDirection: 'row', backgroundColor: Colors.cardBg,
    paddingHorizontal: 12, paddingVertical: 10, gap: 8,
  },
  filterTab: {
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20,
    backgroundColor: Colors.background,
  },
  filterTabActive: { backgroundColor: Colors.primary },
  filterText: { fontSize: 12, fontWeight: '600', color: Colors.textSecondary },
  filterTextActive: { color: '#fff' },
  logRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBg,
    borderRadius: 12, padding: 12, marginBottom: 8,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  logIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  logInfo: { flex: 1 },
  logName: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  logMsg: { fontSize: 12, color: Colors.textSecondary, marginTop: 1 },
  logStaff: { fontSize: 11, color: Colors.accent, marginTop: 2 },
  logTime: { fontSize: 11, color: Colors.textSecondary },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: Colors.textSecondary, marginTop: 12 },
});
