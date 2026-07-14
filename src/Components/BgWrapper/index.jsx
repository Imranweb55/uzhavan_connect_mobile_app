import React, { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import { ColorPalatte } from '../../Themes';

const BackgroundWrapper = ({ children, image, alignBg }) => {
    const [infoState, setInfoState] = useState({
        isKeyboardActive: false
    })

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                console.log('Keyboard is now active (visible)');
                setInfoState((prev) => ({ ...prev, isKeyboardActive: true }))
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                console.log('Keyboard is now inactive (hidden)');
                setInfoState((prev) => ({ ...prev, isKeyboardActive: false }))
            }
        );

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);

    return (
        <View style={{ backgroundColor: ColorPalatte.whiteClr, flex: 1 }}>
            <View style={[styles.logoContainer, { flex: 1, paddingHorizontal: alignBg ? 20 : 0 }]}>
                {image}
            </View>

            <KeyboardAwareScrollView style={[styles.container, infoState?.isKeyboardActive && { minHeight: 350 }]} keyboardShouldPersistTaps="handled">
                {children}
            </KeyboardAwareScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        backgroundColor: ColorPalatte.primaryClr_50,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        padding: 20,
        bottom: 0,
        flex: 1,
    },
    logoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        minHeight: 100,
    },
});

export default BackgroundWrapper;
