import React, { useCallback, useRef } from 'react'
import { View, Linking, TouchableOpacity } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { VITE_SUPPORT_GMAIL } from "@env"
import { ColorPalatte, FontStyle } from '../../Themes'
import { Avatar, BottomSheet, ButtonComp, SecondaryHeader, StatusBarComp, Typo } from '../../Components'
import useUserData from '../../Hooks/useFetchUser'
import { ListCard } from './Component'
import { PROFILE_MENU } from '../../Interface'
import { userProfile } from '../../Redux/Action/Profile'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { showToast } from '../../Utils/Helper/toastHelper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { EditIcon, MarketingIcon, RetailerIcon } from '../../Config/ImgConfig'

const ProfileScreen = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation()
    const { user } = useUserData();
    const { data } = useSelector(state => state.profile);
    const logoutBottomSheetRef = useRef(null);

    useFocusEffect(useCallback(() => {
        dispatch(userProfile());
    }, [dispatch]));

    const ContactSupport = () => {
        console.log('Contact Support');

    }

    const updateProfile = useCallback((values) => {
        console.log('Updated values:', values);
    }, []);

    const handleItemPress = (key) => {
        switch (key) {
            case 'orders':
                navigation.navigate('OrderDeatils');
                break;
            case 'credit_points':
                navigation.navigate('ProfileDetail', { name: 'Credit Points' });
                break;
            case 'ledger':
                navigation.navigate('Ledger')
                break;
            case 'support':
                const email = VITE_SUPPORT_GMAIL;
                const subject = 'Need Help';
                const body = 'Greeting Support Team,';
                const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                Linking.canOpenURL(url).then((supported) => {
                    if (!supported) {
                        showToast('error', 'No email client found');
                    } else {
                        return Linking.openURL(url);
                    }
                }).catch(() => {
                    showToast('error', 'Could not open email client');
                });
                break;
            case 'logout':
                logoutBottomSheetRef?.current?.open()
                break;
            default:
                break;
        }
    };

    const handleLogout = async () => {
        try {
            await AsyncStorage.clear();
            setTimeout(() => {
                navigation.reset({
                    index: 0,
                    routes: [{ name: "LoginScreen" }],
                });
            }, 50);
        } catch (error) {
            console.error('Logout Dispatch Error:', error);
        }
    };

    return (
        <SafeAreaView style={{ backgroundColor: ColorPalatte.whiteClr, padding: 20, flex: 1 }}>
            <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
            <SecondaryHeader isBack screenName='Account' onPressBack={() => navigation.navigate('BottomTab', { screen: 'Home' })} />
            <View style={{ flexDirection: 'column', gap: 24, paddingVertical: 24 }}>
                <View style={{ borderColor: ColorPalatte.grey_50, width: '100%', justifyContent: 'center', alignItems: 'center', borderWidth: 1, backgroundColor: ColorPalatte.cardBg, borderRadius: 8, position: 'relative' }}>
                    <View style={{ alignItems: 'center', gap: 8, paddingVertical: 24 }}>
                        <Avatar fullName={user?.name || ''} />
                        <Typo style={{ fontFamily: FontStyle.fontBold }} type='h5' title={user?.name || ''} />
                        <Typo style={{ fontFamily: FontStyle.fontMedium, fontSize: 14, color: ColorPalatte.secondaryTxt }} type='h5' title={user?.email || ''} />
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            {user?.role === 1 ? (
                                <MarketingIcon />
                            ) : (
                                <RetailerIcon />
                            )}
                            <Typo type='label' title={user?.role === 1 ? 'Marketing Person' : 'Retailer'} style={{ color: user?.role === 1 ? ColorPalatte.secondaryClr : ColorPalatte.primaryClr }} />
                        </View>
                    </View>

                    <TouchableOpacity style={{ paddingVertical: 8, paddingHorizontal: 12, borderWidth: 1, borderRadius: 8, backgroundColor: ColorPalatte.whiteClr, borderColor: ColorPalatte.primaryClr, position: 'absolute', top: 16, right: 16 }} onPress={() => navigation.navigate('ProfileDetail', { name: 'My Profile', updateProfile, data: data?.response?.[0] })}>
                        <EditIcon color={ColorPalatte.primaryClr} />
                    </TouchableOpacity>
                </View>

                <ListCard
                    onItemPress={handleItemPress}
                    menuItems={PROFILE_MENU}
                />
            </View>

            <BottomSheet ref={logoutBottomSheetRef}>
                <Typo type='h3' title='Logout' />
                <Typo type='p' title={`Are you sure you want to Logout?`} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 20, gap: 16 }}>
                    <View style={{ flex: 1 }}>
                        <ButtonComp type='mediumPrimary' onPress={() => logoutBottomSheetRef?.current?.close()} title='No, Stay' />
                    </View>
                    <View style={{ flex: 1 }}>
                        <ButtonComp
                            type='mediumSecondary'
                            onPress={handleLogout}
                            title='Yes, Exit'
                        />
                    </View>
                </View>
            </BottomSheet>
        </SafeAreaView>
    )
}

export default ProfileScreen
