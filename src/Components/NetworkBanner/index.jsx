import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { useNetworkStatus } from '../../Hooks/useNetworkStatus';
import { ColorPalatte, FontStyle } from '../../Themes';

const NetworkBanner = () => {
    const { isConnected, isPoorConnection, justReconnected } = useNetworkStatus();

    if (!isConnected) {
        return (
            <View style={styles.container}>
                <Text style={styles.error}>Oops! No internet connection</Text>
            </View>
        );
    }

    if (isPoorConnection) {
        return (
            <View style={styles.container}>
                <Text style={styles.warning}>Oops! Poor network detected</Text>
            </View>
        );
    }

    if (justReconnected) {
        return (
            <View style={styles.container}>
                <Text style={styles.success}>Hurray! Back online</Text>
            </View>
        );
    }

    return null;
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        position: 'absolute',
        top: 0,
        zIndex: 999,
    },
    error: {
        backgroundColor: ColorPalatte.ErrorBg,
        color: ColorPalatte.ErrorTxt,
        textAlign: 'center',
        padding: 12,
        fontFamily: FontStyle.fontSemiBold
    },
    warning: {
        backgroundColor: ColorPalatte.WarningBg,
        color: ColorPalatte.WarningTxt,
        textAlign: 'center',
        padding: 12,
        fontFamily: FontStyle.fontSemiBold
    },
    success: {
        backgroundColor: ColorPalatte.successBg,
        color: ColorPalatte.successTxt,
        textAlign: 'center',
        padding: 12,
        fontFamily: FontStyle.fontSemiBold
    },
});

export default NetworkBanner;
