import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { getDelegateByQR } from '../services/api';

// Lazy-load camera only on native to avoid web crashes
let CameraView: any = null;
let useCameraPermissions: any = () => [{ granted: false }, () => {}];
if (Platform.OS !== 'web') {
  const cam = require('expo-camera');
  CameraView = cam.CameraView;
  useCameraPermissions = cam.useCameraPermissions;
}

export default function QRScannerScreen({ navigation }: any) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [torch, setTorch] = useState(false);
  const [manualCode, setManualCode] = useState('');

  useEffect(() => {
    if (Platform.OS !== 'web' && !permission?.granted) requestPermission();
  }, []);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    try {
      const res = await getDelegateByQR(data);
      navigation.navigate('DelegateDetails', { delegate: res.data });
    } catch (e: any) {
      Alert.alert('Not Found', e?.response?.data?.message || 'Invalid QR code', [
        { text: 'Scan Again', onPress: () => setScanned(false) },
      ]);
    }
  };

  const handleManualSearch = async () => {
    if (!manualCode.trim()) return;
    try {
      const res = await getDelegateByQR(manualCode.trim());
      navigation.navigate('DelegateDetails', { delegate: res.data });
    } catch (e: any) {
      Alert.alert('Not Found', e?.response?.data?.message || 'No delegate found for this code');
    }
  };

  // Web: show manual QR code entry instead of camera
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>QR Scanner</Text>
        </View>
        <View style={styles.webFallback}>
          <View style={styles.webIcon}>
            <Ionicons name="qr-code" size={64} color={Colors.accent} />
          </View>
          <Text style={styles.webTitle}>Enter QR Code Manually</Text>
          <Text style={styles.webSub}>Camera scanning is available on the mobile app</Text>
          <TextInput
            style={styles.webInput}
            placeholder="Paste or type QR code / delegate ID..."
            placeholderTextColor={Colors.textSecondary}
            value={manualCode}
            onChangeText={setManualCode}
            autoCapitalize="none"
          />
          <TouchableOpacity style={styles.webBtn} onPress={handleManualSearch}>
            <Text style={styles.webBtnText}>Look Up Delegate</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.manualBtn} onPress={() => navigation.navigate('Delegates')}>
            <Ionicons name="search" size={18} color={Colors.accent} />
            <Text style={styles.manualText}>  Search by Name / Email</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!permission) return <View style={styles.center}><Text>Requesting camera...</Text></View>;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Ionicons name="camera-outline" size={48} color={Colors.textSecondary} />
        <Text style={styles.permText}>Camera permission required</Text>
        <TouchableOpacity style={styles.permBtn} onPress={requestPermission}>
          <Text style={styles.permBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>QR Scanner</Text>
        <TouchableOpacity onPress={() => setTorch(!torch)}>
          <Ionicons name={torch ? 'flash' : 'flash-off'} size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <CameraView
        style={styles.camera}
        facing="back"
        enableTorch={torch}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
      >
        <View style={styles.overlay}>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
          <Text style={styles.scanHint}>Align QR code within the frame</Text>
        </View>
      </CameraView>

      <View style={styles.footer}>
        {scanned && (
          <TouchableOpacity style={styles.rescanBtn} onPress={() => setScanned(false)}>
            <Ionicons name="refresh" size={18} color="#fff" />
            <Text style={styles.rescanText}>  Scan Again</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.manualBtn} onPress={() => navigation.navigate('Delegates')}>
          <Ionicons name="search" size={18} color={Colors.accent} />
          <Text style={styles.manualText}>  Search Manually</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const CORNER = 24;
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary, padding: 20, paddingTop: 54,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  camera: { flex: 1 },
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  scanFrame: { width: 240, height: 240, position: 'relative' },
  corner: { position: 'absolute', width: CORNER, height: CORNER, borderColor: Colors.accent, borderWidth: 3 },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  scanHint: { color: 'rgba(255,255,255,0.7)', marginTop: 20, fontSize: 13 },
  footer: {
    backgroundColor: Colors.primary, padding: 20, paddingBottom: 36,
    flexDirection: 'row', justifyContent: 'center', gap: 16,
  },
  rescanBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.accent, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 20,
  },
  rescanText: { color: '#fff', fontWeight: '600' },
  manualBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(59,130,246,0.15)', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 20,
  },
  manualText: { color: Colors.accent, fontWeight: '600' },
  permText: { color: Colors.textSecondary, marginTop: 12, marginBottom: 20 },
  permBtn: { backgroundColor: Colors.primary, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 24 },
  permBtnText: { color: '#fff', fontWeight: '600' },
  // Web fallback styles
  webFallback: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: Colors.background, padding: 32,
  },
  webIcon: {
    width: 120, height: 120, borderRadius: 30,
    backgroundColor: Colors.accent + '15', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  webTitle: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary, marginBottom: 8 },
  webSub: { fontSize: 13, color: Colors.textSecondary, marginBottom: 28, textAlign: 'center' },
  webInput: {
    width: '100%', maxWidth: 400, backgroundColor: Colors.cardBg,
    borderRadius: 12, padding: 14, fontSize: 14, color: Colors.textPrimary,
    borderWidth: 1, borderColor: Colors.border, marginBottom: 14,
  },
  webBtn: {
    width: '100%', maxWidth: 400, backgroundColor: Colors.primary,
    borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginBottom: 12,
  },
  webBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
