import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';

export default function App() {
  // Check camera permissions and get the function to request permission
  const [permission, requestPermission] = useCameraPermissions();
  // Track whether a barcode has already been scanned
  const [scanned, setScanned] = useState(false);
  // Store the scanned barcode number
  const [barcode, setBarcode] = useState<string | null>(null);
  // Store the type of the scanned barcode
  const [barcodeType, setBarcodeType] = useState<string>('');

  // This function is called when the camera detects a barcode
  const handleBarcodeScanned = (result: BarcodeScanningResult) => {

    // Prevent the same barcode from being scanned multiple times
    if (scanned) return;

    // Mark the barcode as scanned
    setScanned(true);
    // Save the barcode number from the scan result
    setBarcode(result.data);
    setBarcodeType(result.type.toUpperCase());
  };

  // Wait until camera permission information has loaded
  if (!permission) {
    return (
      <View style={styles.container}>
        <Text>Waiting camera permissions...</Text>
      </View>
    );
  }

  // Check if the user has granted camera permission
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Barcode Reader</Text>
        <Text style={styles.description}>
          The app requires camera access to read barcodes.
        </Text>

        {/* Button to request camera permission */}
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

        {/* Show the camera only if no barcode has been scanned */}
        {!scanned && (
          <CameraView
            style={styles.camera}
            // Use the back camera of the phone
            facing="back"
            // Define which barcode types the camera should recognize
            barcodeScannerSettings={{
              barcodeTypes: ['ean13', 'ean8'],
            }}

            // Call the barcode scanning function when a barcode is detected
            onBarcodeScanned={handleBarcodeScanned}
          />
        )}

        {/* Display the scanned barcode information */}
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

      {/* Show the button after a barcode has been scanned */}
      {scanned && (
        <TouchableOpacity
          style={styles.button}

          // Reset the scanned data to allow scanning a new barcode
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