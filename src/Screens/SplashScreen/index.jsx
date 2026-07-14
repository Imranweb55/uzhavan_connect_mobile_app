import React, { useEffect, useRef } from 'react';
import { ImageBackground, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ColorPalatte } from '../../Themes';
import { SplashLogo, SplashBg } from '../../Config/ImgConfig';
import { StatusBarComp } from '../../Components';
import { getAuthToken } from '../../Utils/Helper/checkAuth';

const SplashScreen = () => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const navigation = useNavigation();

    useEffect(() => {
        const splashStart = async () => {
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }).start();

            const user = await getAuthToken();
            const timer = setTimeout(() => {
                if (user?.token) {
                    navigation.replace('BottomTab', { Screen: 'Home' });
                } else {
                    navigation.replace('ConnectScreen');
                }
            }, 2000);

            return timer;
        };

        const timerRef = splashStart();

        return () => clearTimeout(timerRef);
    }, [fadeAnim, navigation]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr }}>
            <StatusBarComp backgroundColor={ColorPalatte.whiteClr} hidden={true} />
            <ImageBackground source={SplashBg} style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Animated.Image
                    source={SplashLogo}
                    resizeMode="contain"
                    style={{ width: 300, height: 300, opacity: fadeAnim }}
                />
            </ImageBackground>
        </SafeAreaView>
    );
};

export default SplashScreen;
