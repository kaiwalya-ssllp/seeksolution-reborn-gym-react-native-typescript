import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, Button, useColorScheme } from "react-native";
import { CameraView, Camera, BarcodeScanningResult } from "expo-camera";
import CustomButtonComponent from "~/components/custom-button-component/CustomButtonComponent";
import { GlobalColor } from "~/context/globalstyles";

const QrScannerScreen =()=> {
    const colorTheme = useColorScheme();
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor:GlobalColor.white[colorTheme || 'dark'],
        },
    });
    // const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [scanned, setScanned] = useState<boolean>(false);

    // useEffect(() => {
    //     const getCameraPermissions = async () => {
    //         const { status } = await Camera.requestCameraPermissionsAsync();
    //         setHasPermission(status === "granted");
    //     };

    //     getCameraPermissions();
    // }, []);

    const handleBarcodeScanned = (scanningResult: BarcodeScanningResult) => {
        const { type, data } = scanningResult;
        setScanned(true);
        alert(`Barcode type: ${type}\nData: ${data}`);
    };

    // if (hasPermission === null) {
    //     return <Text>Requesting camera permission...</Text>;
    // }

    // if (hasPermission === false) {
    //     return <Text>No access to camera</Text>;
    // }

    return (
        <View style={styles.container}>
            <View style={{ flex: 0.7, justifyContent: 'flex-end', alignItems: 'center' }}>
                <View style={{ height: 300, width: 300 }}>
                    <CameraView
                        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                        barcodeScannerSettings={{
                            barcodeTypes: [
                                "qr",
                                "pdf417",
                                "code128",
                                "code39",
                                "ean13",
                                "ean8",
                                "upc_a",
                                "upc_e",
                            ]
                        }}
                        style={[StyleSheet.absoluteFillObject, { borderRadius: 10 }]}
                    />
                </View>
            </View>
            <View style={{ flex: 0.3}}>
                {scanned && (
                    <CustomButtonComponent
                    style={{marginHorizontal:'14%', marginTop:'5%'}}
                        onPress={() => setScanned(false)} title={"Scan Again"} colors={["#FFBF00", "#EADDCA"]} />
                )}
            </View>
        </View>
    );
}
export default QrScannerScreen;