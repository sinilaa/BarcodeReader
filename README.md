# Barcode Reader

## Description

This is a simple React Native Barcode Reader application. The application uses the phone's camera to scan EAN barcodes and displays the scanned barcode as a number.

Users can scan EAN-13 and EAN-8 barcodes and view the barcode number and its type on the screen. They can also scan a new barcode by pressing the Read New Barcode button.

The application uses Expo Camera to access the phone's camera and recognize barcodes.

## Features

- Scan EAN-13 barcodes
- Scan EAN-8 barcodes
- Use the phone's back camera to read barcodes
- Display the scanned barcode as a number
- Display the barcode type
- Request camera permission from the user
- Scan a new barcode using the Read New Barcode button
- Prevent the same barcode from being scanned multiple times

## Technologies used

- React Native
- Expo
- TypeScript
- Expo Camera (`expo-camera`)
- React Hooks (`useState`)

## Running the application

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Install Expo Camera:

   ```bash
   npx expo install expo-camera
   ```

5. Start the application:

   ```bash
   npx expo start
   ```

6. Scan the QR code with Expo Go to open the application on your phone.
7. Grant camera permission when requested.

8. Point your phone's camera at an EAN-13 or EAN-8 barcode to scan it.
