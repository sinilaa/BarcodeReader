import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [barcode, setBarcode] = useState<string | null>(null);
  const [barcodeType, setBarcodeType] = useState<string>('');

  const handleBarcodeScanned = (result: BarcodeScanningResult) => {
    if (scanned) return;

    setScanned(true);
    setBarcode(result.data);
    setBarcodeType(result.type.toUpperCase());
  };

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text>Ladataan kameran käyttöoikeuksia...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Barcode Reader</Text>
        <Text style={styles.description}> The app requires camera access to read barcodes.</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>
            Grant camera access
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Barcode Reader</Text>

      <Text style={styles.description}>
        Point the camera at the EAN barcode
      </Text>

      <View style={styles.cameraContainer}>
        {!scanned && (
          <CameraView
            style={styles.camera}
            facing="back"
            barcodeScannerSettings={{
              barcodeTypes: ['ean13', 'ean8'],
            }}
            onBarcodeScanned={handleBarcodeScanned}
          />
        )}

        {scanned && (
          <View style={styles.scannedContainer}>
            <Text style={styles.successText}>
              Barcode scanned!
            </Text>

            <Text style={styles.barcodeNumber}>
              {barcode}
            </Text>

            <Text style={styles.barcodeType}>
              Type: {barcodeType}
            </Text>
          </View>
        )}
      </View>

      {scanned && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setScanned(false);
            setBarcode(null);
            setBarcodeType('');
          }}
        >
          <Text style={styles.buttonText}>
            Read New Barcode
          </Text>
        </TouchableOpacity>
      )}

      {!scanned && (
        <Text style={styles.instruction}>
          Wait for the camera to recognize the barcode.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 25,
  },
  cameraContainer: {
    width: '100%',
    height: 350,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  scannedContainer: {
    alignItems: 'center',
    padding: 20,
  },
  successText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4ade80',
    marginBottom: 20,
  },
  barcodeNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: 2,
  },
  barcodeType: {
    fontSize: 16,
    color: '#cbd5e1',
    marginTop: 15,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    marginTop: 25,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  instruction: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 20,
    textAlign: 'center',
  },
});