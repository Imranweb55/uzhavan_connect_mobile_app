import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { fetchDriverLocation } from '../../Redux/Action/Order';
import { ColorPalatte, FontStyle } from '../../Themes';
import { SecondaryHeader, StatusBarComp } from '../../Components';
import { SafeAreaView } from 'react-native-safe-area-context';

const POLL_INTERVAL = 5000; // fetch every 5 seconds

const LiveTrackingScreen = ({ route }) => {
    const { orderId, deliveryAddress, deliveryLat, deliveryLng } = route.params;
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const mapRef = useRef(null);
    const intervalRef = useRef(null);

    const [driverLocation, setDriverLocation] = useState(null);
    const [driverName, setDriverName] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchLocation = () => {
        dispatch(fetchDriverLocation({ orderId })).then((res) => {
            if (res?.payload?.status === 200) {
                const { lat, lng, driverName: name } = res.payload.data.response;
                setDriverLocation({ latitude: parseFloat(lat), longitude: parseFloat(lng) });
                setDriverName(name);
                setLoading(false);

                // Animate map to fit both driver and delivery point
                if (mapRef.current && deliveryLat && deliveryLng) {
                    mapRef.current.fitToCoordinates(
                        [
                            { latitude: parseFloat(lat), longitude: parseFloat(lng) },
                            { latitude: deliveryLat, longitude: deliveryLng },
                        ],
                        { edgePadding: { top: 80, right: 80, bottom: 80, left: 80 }, animated: true }
                    );
                }
            } else {
                setLoading(false);
            }
        });
    };

    useEffect(() => {
        fetchLocation();
        intervalRef.current = setInterval(fetchLocation, POLL_INTERVAL);
        return () => clearInterval(intervalRef.current); // cleanup on unmount
    }, [orderId]);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
            <SecondaryHeader isBack screenName={'Track Driver'} onPressBack={() => navigation.goBack()} />

            {loading ? (
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color={ColorPalatte.primaryClr} />
                    <Text style={styles.loaderText}>Finding your driver...</Text>
                </View>
            ) : (
                <View style={{ flex: 1 }}>
                    <MapView
                        ref={mapRef}
                        provider={PROVIDER_GOOGLE}
                        style={styles.map}
                        initialRegion={{
                            latitude: driverLocation?.latitude || deliveryLat || 11.0,
                            longitude: driverLocation?.longitude || deliveryLng || 77.0,
                            latitudeDelta: 0.05,
                            longitudeDelta: 0.05,
                        }}
                    >
                        {/* Driver Marker */}
                        {driverLocation && (
                            <Marker
                                coordinate={driverLocation}
                                title={driverName || 'Driver'}
                                description="Your delivery driver"
                                pinColor="blue"
                            />
                        )}

                        {/* Delivery Address Marker */}
                        {deliveryLat && deliveryLng && (
                            <Marker
                                coordinate={{ latitude: deliveryLat, longitude: deliveryLng }}
                                title="Delivery Location"
                                description={deliveryAddress}
                                pinColor="red"
                            />
                        )}
                    </MapView>

                    {/* Driver Info Card at Bottom */}
                    <View style={styles.driverCard}>
                        <Text style={styles.driverLabel}>Driver</Text>
                        <Text style={styles.driverName}>{driverName || 'Assigned Driver'}</Text>
                        <Text style={styles.statusText}>🟢 On the way to you</Text>
                    </View>
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: ColorPalatte.whiteClr },
    map: { flex: 1 },
    loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
    loaderText: { color: ColorPalatte.grey_300, fontFamily: FontStyle.fontMedium },
    driverCard: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    driverLabel: { color: ColorPalatte.grey_300, fontSize: 12, fontFamily: FontStyle.fontMedium },
    driverName: { fontSize: 18, fontFamily: FontStyle.fontMedium, color: ColorPalatte.primartTxt, marginTop: 4 },
    statusText: { marginTop: 6, color: ColorPalatte.successClr, fontFamily: FontStyle.fontMedium },
});

export default LiveTrackingScreen;