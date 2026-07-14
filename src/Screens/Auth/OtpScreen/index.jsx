import React, { useState } from 'react';
import { View, Dimensions, TouchableOpacity, Keyboard, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { ButtonComp, Typo, StatusBarComp, CheckboxComp, OTPInput } from '../../../Components';
import { ColorPalatte, FontSize } from '../../../Themes';
import { EditIcon, OtpBg } from '../../../Config/ImgConfig';
import { otpSchema } from '../../../Utils/Helper/ValidationSchema';
import { showToast } from '../../../Utils/Helper/toastHelper';
import { authLogin, authOtpVerify } from '../../../Redux/Action/Auth';
import { userProfile } from '../../../Redux/Action/Profile';
import useAutoOtp from '../../../Hooks/useAutoOtp';
import KeyboardAvoidingContainer from '../../../Components/KeyboardAvoidingContainer';


const { height, width } = Dimensions.get('window');

const OtpScreen = ({ route }) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { phone, is_from, otp } = route.params;
  const [otpData, setOtpData] = useState({
    infoData: {
      loading: false,
    },
    otp: ""
  });

  useAutoOtp((otp) => {
    setOtpData(prev => ({ ...prev, otp }));
    formik.setFieldValue("otp", otp);
  }, 6);

  const formik = useFormik({
    initialValues: {
      otp: otp || '',
      // terms: false,
    },
    validationSchema: otpSchema,
    onSubmit: values => {
      Keyboard.dismiss();
      const payload = {
        phone: {
          code: '+91',
          number: phone,
        },
        otp: values?.otp?.toString(),
      };
      setOtpData(prev => ({
        ...prev,
        infoData: {
          ...prev.infoData,
          loading: true,
        },
      }));
      dispatch(authOtpVerify(payload)).then(async res => {
        console.log(res, 'res otp');

        if (res?.payload?.status === 200) {
          showToast('success', 'OTP verified successfully');
          setOtpData(prev => ({
            ...prev,
            infoData: {
              ...prev.infoData,
              loading: false,
            },
          }));
          await AsyncStorage.setItem('token', res?.payload?.data?.token);
          await AsyncStorage.setItem('role', String(res?.payload?.data?.role));
          dispatch(userProfile()).then(async res => {
            if (res?.payload?.status === 200) {
              await AsyncStorage.setItem('email', res?.payload?.data?.response?.[0]?.email || '',);
              await AsyncStorage.setItem('full_name', `${res?.payload?.data?.response?.[0]?.first_name || ''} ${res?.payload?.data?.response?.[0]?.last_name || ''}`);
              await AsyncStorage.setItem('user_id', res?.payload?.data?.response?.[0]?._id || '');
              await AsyncStorage.setItem('phone_number', res?.payload?.data?.response?.[0]?.phone?.number || '');
              await AsyncStorage.setItem('available_address', res?.payload?.data?.response?.[0]?.availability_address || '');
              await AsyncStorage.setItem('location', JSON.stringify(res?.payload?.data?.response?.[0]?.location ?? {}));
              await AsyncStorage.setItem('address', JSON.stringify(res?.payload?.data?.response?.[0]?.address ?? {}));
              if (is_from === 'Register') {
                setTimeout(() => {
                  navigation.navigate('SuccessScreen', {
                    screenRoute: {
                      routeName: 'BottomTab',
                      params: { screen: 'Home' },
                    },
                    message: 'Successfully Created a Account',
                  });
                }, 0);
              } else {
                setTimeout(() => {
                  navigation.navigate('BottomTab', { screen: 'Home' });
                }, 0);
              }
            } else {
              showToast('error', 'Something went wrong');
            }
          });
        } else {
          setOtpData(prev => ({
            ...prev,
            infoData: {
              ...prev.infoData,
              loading: false,
            },
          }));
          showToast('error', res?.payload?.message);
        }
      });
    },
  });

  const handleResendOtp = () => {
    formik.setFieldValue('otp', '')
    dispatch(authLogin({ phone: { code: "+91", number: phone } })).then((res) => {
      if (res?.payload?.status === 200) {
        formik.setFieldValue('otp', res?.payload?.data?.otp)
        showToast('success', 'OTP Sent Successfully');
      } else {
        showToast('error', res?.payload?.data?.message)
      }
    })
  }

  return (
    <KeyboardAvoidingContainer backgroundColor='#272727'>
      <View style={{ flex: 1 }}>
        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
          <OtpBg height={height * 0.55} width={width} />
        </View>
        <View style={{ borderTopLeftRadius: 50, borderTopRightRadius: 50, paddingHorizontal: 20, backgroundColor: ColorPalatte.primaryClr_50, gap: 24, paddingVertical: 32 }} >
          <View style={{ flexDirection: 'column', gap: 24 }}>
            <View style={{ alignItems: 'center', gap: 12 }}>
              <Typo type="h2" title="Verify Mobile Number" />
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Typo type="p" title={`Enter OTP Sent to ${phone}`} />
                <TouchableOpacity onPress={() => navigation.goBack()}>
                  <EditIcon />
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ alignItems: 'center', gap: 10 }}>
              <OTPInput
                length={6}
                value={formik?.values?.otp?.toString() || ''}
                setValue={val => formik.setFieldValue('otp', val)}
              />
              {formik.submitCount > 0 && (formik.errors.otp) && (
                <Typo
                  style={{ color: ColorPalatte.errorclr, fontSize: FontSize.fontSize12 }}
                  title={formik.errors.otp}
                />
              )}
            </View>
          </View>

          <View style={{ flexDirection: 'column', gap: 8 }}>
            <View style={{ flexDirection: 'column', gap: 16 }}>
              {/* <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
                <CheckboxComp
                  value={formik.values.terms}
                  onValueChange={value => formik.setFieldValue('terms', value)}
                />
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Typo type="label" title="Accept " />
                  <Typo
                    type="label"
                    style={{ color: ColorPalatte.primaryClr }}
                    title="Terms and Conditions & Privacy Policy"
                  />
                </View>
              </View> */}
              <ButtonComp
                title="Verify & Proceed"
                type="largePrimary"
                onPress={formik.handleSubmit}
                disable={otpData?.infoData?.loading}
              />
            </View>

            <View style={{ alignItems: 'center', flexDirection: 'row', gap: 10, justifyContent: 'center', paddingBottom: 20 }}>
              <Typo type="label" title="Don’t Receive a Code?" />
              <TouchableOpacity onPress={handleResendOtp}>
                <Typo style={{ color: ColorPalatte.secondaryClr }} type="label" title="Resend OTP" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingContainer>
  );
};

export default OtpScreen;
