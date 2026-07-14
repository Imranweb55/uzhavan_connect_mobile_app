import React, { useRef, useEffect } from 'react';
import { View, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SuccessIcon } from '../../Config/ImgConfig';
import { StatusBarComp, Typo } from '../../Components';
import { ColorPalatte } from '../../Themes';
import { SafeAreaView } from 'react-native-safe-area-context';

const SuccessScreen = ({ route }) => {
    const { message, screenRoute, screen, is_from } = route.params
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const navigation = useNavigation();

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
        }).start(() => {
            setTimeout(() => {
                if (is_from === 'checkout') {
                    navigation.navigate('BottomTab', { screen: 'Home' })
                } else if (screenRoute && screenRoute?.routeName) {
                    navigation.navigate(screenRoute?.routeName, screenRoute?.params || {});
                } else {
                    navigation.navigate(screen);
                }
            }, 1000);
        });
    }, [fadeAnim, navigation]);

    return (
        <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 25, backgroundColor: ColorPalatte.whiteClr }}>
            <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
            <Animated.View style={{ opacity: fadeAnim }}>
                <SuccessIcon />
            </Animated.View>
            <View style={{ paddingHorizontal: 40 }}>
                <Typo style={{ textAlign: 'center' }} type='h3' title={message} />
            </View>
        </SafeAreaView>
    )
}

export default SuccessScreen
