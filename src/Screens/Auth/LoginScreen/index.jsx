import React, { useState } from 'react';
import { View, Keyboard, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFormik } from 'formik';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ButtonComp, Typo, TextInput, StatusBarComp } from '../../../Components';
import { LoginSchema } from '../../../Utils/Helper/ValidationSchema';
import { ColorPalatte, FontSize, FontStyle } from '../../../Themes';
import { VegetableImg } from '../../../Config/ImgConfig';
import { useDispatch } from 'react-redux';
import { authLogin } from '../../../Redux/Action/Auth';
import { showToast } from '../../../Utils/Helper/toastHelper';
import KeyboardAvoidingContainer from '../../../Components/KeyboardAvoidingContainer';

const LoginScreen = ({ route }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch()
    const { is_from } = route.params || {}
    const [loginData, setLoginData] = useState({
        infoState: {
            loading: false
        }
    })

    const formik = useFormik({
        initialValues: {
            phone: ''
        },
        validationSchema: LoginSchema,
        onSubmit: (values) => {
            Keyboard.dismiss()
            setLoginData(prev => ({
                ...prev,
                infoState: {
                    ...prev.infoState,
                    loading: true
                }
            }));

            dispatch(authLogin({ phone: { code: "+91", number: values?.phone } })).then((res) => {
                console.log(res, 'res');

                if (res?.payload?.data?.status === 0) {
                    setLoginData(prev => ({
                        ...prev,
                        infoState: {
                            ...prev.infoState,
                            loading: false
                        }
                    }));
                    showToast('success', 'Please register to login');
                    setTimeout(() => {
                        navigation.navigate('SelectTypeScreen', { phone_number: values?.phone })
                    }, 100)
                } else if (res?.payload?.data?.status === 1) {
                    setLoginData(prev => ({
                        ...prev,
                        infoState: {
                            ...prev.infoState,
                            loading: false
                        }
                    }));
                    AsyncStorage.setItem('credit_points', res?.payload?.data?.general?.credits)
                    showToast('success', 'OTP Sent Successfully');
                    setTimeout(() => {
                        navigation.navigate("OtpScreen", { phone: values?.phone, is_from: is_from || '', otp: res?.payload?.data?.otp })
                    }, 100)
                }
                else {
                    setLoginData(prev => ({
                        ...prev,
                        infoState: {
                            ...prev.infoState,
                            loading: false
                        }
                    }));
                    showToast('error', 'Something went wrong');
                }
            })
        },
    });

    return (
        <KeyboardAvoidingContainer >
            <View style={{ flex: 1 }}>
                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                    <VegetableImg />
                </View>
                <View style={{ borderTopLeftRadius: 50, borderTopRightRadius: 50, paddingHorizontal: 20, backgroundColor: ColorPalatte.primaryClr_50, gap: 24, paddingVertical: 32 }}>
                    <View style={{ gap: 32 }}>
                        <View style={{ alignItems: 'center', flexDirection: 'column', gap: 8 }}>
                            <Typo type='h2' title='Welcome to Get Fresh' />
                            <Typo type='p' title='Enter your phone number' />
                        </View>

                        <TextInput
                            label="Mobile Number"
                            placeholder="Enter Mobile Number"
                            keyboardType="phone-pad"
                            type='phonenumber'
                            onChangeText={formik.handleChange('phone')}
                            onBlur={formik.handleBlur('phone')}
                            value={formik.values.phone}
                            error={formik.touched.phone && formik.errors.phone}
                            isMandatory
                        />
                    </View>

                    <View style={{ flexDirection: 'column', gap: 12, alignItems: 'center', paddingBottom: 20 }}>
                        <ButtonComp
                            title="Log In"
                            type="largePrimary"
                            onPress={formik.handleSubmit}
                            disable={loginData?.loading}
                        />
                        <View style={{ flexDirection: 'row', gap: 4 }}>
                            <Typo type='p' title='Don’t Have an Account ?' style={{ fontSize: FontSize.fontSize14, color: ColorPalatte.primartTxt }} />
                            <TouchableOpacity onPress={() => navigation.navigate('SelectTypeScreen')}>
                                <Typo type='p' title='Register' style={{ color: ColorPalatte.primaryClr, fontSize: FontSize.fontSize14, fontFamily: FontStyle.fontSemiBold }} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

            </View>
        </KeyboardAvoidingContainer>
    );
};

export default LoginScreen;
