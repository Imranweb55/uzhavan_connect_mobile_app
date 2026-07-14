import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFormik } from 'formik';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ColorPalatte } from '../../../../Themes';
import { Avatar, ButtonComp, SecondaryHeader, StatusBarComp, TextInput, Typo } from '../../../../Components';
import { ProfileSchema } from '../../../../Utils/Helper/ValidationSchema';
import CreditCard from '../CreditCard';
import useUserData from '../../../../Hooks/useFetchUser';
import { MarketingIcon, RetailerIcon } from '../../../../Config/ImgConfig';
import KeyboardAvoidingContainer from '../../../../Components/KeyboardAvoidingContainer';
import { useKeyboard } from '../../../../Hooks/useKeyboardStatus';

const DetailScreen = ({ route }) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const { name, updateProfile, data } = route.params;
    const { user } = useUserData();
    const { isVisible } = useKeyboard();

    const profileFormik = useFormik({
        enableReinitialize: true,
        initialValues: {
            first_name: data?.first_name || '',
            last_name: data?.last_name || '',
            email: data?.email || '',
            number: data?.phone?.number || '',
            ...(user?.role === 2 && {
                address: `${data?.address?.line1 !== undefined ? `${data?.address?.line1},` : ''} ${data?.address?.line2 !== undefined ? `${data?.address?.line2}, ` : ''} ${data?.address?.state !== undefined ? `${data?.address?.state}, ` : ''} ${data?.address?.city !== undefined ? `${data?.address?.city}, ` : ''} ${data?.address?.zipcode !== undefined ? `${data?.address?.zipcode}, ` : ''} ${data?.address?.country !== undefined ? `${data?.address?.country}, ` : ''}`,
            })
        },
        validationSchema: ProfileSchema,
        onSubmit: (values) => {
            updateProfile?.(values);
        },
    });

    const renderMyProfile = () => (
        <View style={{ flex: 1, gap: 12, padding: 20, position: 'relative' }}>
            <View style={{ gap: 12, borderColor: ColorPalatte.grey_50, width: '100%', justifyContent: 'center', alignItems: 'center', borderWidth: 1, backgroundColor: ColorPalatte.cardBg, borderRadius: 8, paddingVertical: 24, marginVertical: 24 }}>
                <Avatar fullName={`${profileFormik.values.first_name} ${profileFormik.values.last_name}`} />

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 1, borderColor: user?.role === 1 ? ColorPalatte.secondaryClr : ColorPalatte.primaryClr, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 50 }}>
                    {user?.role === 1 ? <MarketingIcon /> : <RetailerIcon />}
                    <Typo
                        type="label"
                        title={user?.role === 1 ? 'Marketing Person' : 'Retailer'}
                        style={{ color: user?.role === 1 ? ColorPalatte.secondaryClr : ColorPalatte.primaryClr }}
                    />
                </View>
            </View>

            <TextInput
                label="First Name"
                value={profileFormik.values.first_name}
                onChangeText={profileFormik.handleChange('first_name')}
                onBlur={profileFormik.handleBlur('first_name')}
                error={profileFormik.touched.first_name && profileFormik.errors.first_name}
            />
            <TextInput
                label="Last Name"
                value={profileFormik.values.last_name}
                onChangeText={profileFormik.handleChange('last_name')}
                onBlur={profileFormik.handleBlur('last_name')}
                error={profileFormik.touched.last_name && profileFormik.errors.last_name}
            />
            <TextInput
                label="Email ID"
                value={profileFormik.values.email}
                onChangeText={profileFormik.handleChange('email')}
                onBlur={profileFormik.handleBlur('email')}
                error={profileFormik.touched.email && profileFormik.errors.email}
            />
            <TextInput
                label="Mobile Number"
                value={profileFormik.values.number}
                onChangeText={profileFormik.handleChange('number')}
                onBlur={profileFormik.handleBlur('number')}
                error={profileFormik.touched.number && profileFormik.errors.number}
                type="phonenumber"
            />

            {user?.role === 2 && (
                <TextInput
                    label="Address"
                    value={profileFormik.values.address}
                    onChangeText={profileFormik.handleChange('address')}
                    onBlur={profileFormik.handleBlur('address')}
                    error={profileFormik.touched.address && profileFormik.errors.address}
                    multiline
                // style={{paddingBottom:Platform.OS === 'ios' ? 100 : 0}}
                />
            )}

            {/* {isVisible ? ( */}
            <ButtonComp
                type="largePrimary"
                onPress={profileFormik.handleSubmit}
                title="Update"
            />
            {/* ) : (
                <View style={{ position: 'absolute', bottom: 0, width: '100%', left: 20, right: 20 }}>
                    <ButtonComp
                        type="largePrimary"
                        onPress={profileFormik.handleSubmit}
                        title="Update"
                    />
                </View>
            )} */}
        </View>
    );

    const renderCredit = () => (
        <View style={{ padding: 20 }}>
            <CreditCard />
        </View>
    );

    return (
        <KeyboardAvoidingContainer backgroundColor={ColorPalatte.whiteClr} isHeader headerComp={<SecondaryHeader onPressBack={() => navigation.goBack()} isBack screenName={name} />}>
            {name === 'My Profile' ? renderMyProfile() : renderCredit()}
        </KeyboardAvoidingContainer>
    );
};

export default DetailScreen;
