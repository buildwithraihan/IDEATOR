import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, FlatList,
  TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import DelegateCard from '../components/DelegateCard';
import { getDelegates } from '../services/api';

export default function DelegatesScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [delegates, setDelegates] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchDelegates = async (q?: string) => {
    setLoading(true);
    try {
      const res = await getDelegates(q);
      setDelegates(res.data);
    } catch {
      setDelegates([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDelegates(); }, []);

  const onSearch = (text: string) => {
    setSearch(text);
    if (text.length > 1) fetchDelegates(text);
    else if (text.length === 0) fetchDelegates();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Delegates</Text>
        <Text style={styles.headerSub}>{delegates.length} total</Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={Colors.textSecondary} style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, email or phone..."
          placeholderTextColor={Colors.textSecondary}
          value={search}
          onChangeText={onSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => { setSearch(''); fetchDelegates(); }}>
            <Ionicons name="close-circle" size={18} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={Colors.accent} size="large" />
      ) : (
        <FlatList
          data={delegates}
          keyExtractor={(item: any) => item.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }: { item: any }) => (
            <DelegateCard
              delegate={item}
              onPress={() => navigation.navigate('DelegateDetails', { delegate: item })}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="people-outline" size={48} color={Colors.border} />
              <Text style={styles.emptyText}>No delegates found</Text>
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
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end',
  },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '800' },
  headerSub: { color: Colors.accent, fontSize: 13 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.cardBg, margin: 16, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 10,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  searchInput: { flex: 1, fontSize: 14, color: Colors.textPrimary },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: Colors.textSecondary, marginTop: 12, fontSize: 14 },
});
