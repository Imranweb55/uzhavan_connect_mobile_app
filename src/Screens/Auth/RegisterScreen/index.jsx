import React, { useEffect, useMemo, useState } from 'react';
import { View, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableWithoutFeedback, Keyboard, Dimensions, TouchableOpacity, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFormik } from 'formik';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { ButtonComp, CheckboxComp, MediaUpload, SearchDropdown, SecondaryHeader, StatusBarComp, TextInput, Typo } from '../../../Components';
import { ColorPalatte, FontSize } from '../../../Themes';
import { RegisterSchema } from '../../../Utils/Helper/ValidationSchema';
import { authLogin, authSignup, marketingList } from '../../../Redux/Action/Auth';
import { showToast } from '../../../Utils/Helper/toastHelper';
import KeyboardAvoidingContainer from '../../../Components/KeyboardAvoidingContainer';
import { useKeyboard } from '../../../Hooks/useKeyboardStatus';

const { height } = Dimensions.get('screen')

const RegisterScreen = ({ route }) => {
  const { phone_number, type } = route.params;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { isVisible } = useKeyboard();
  const { marketing } = useSelector(state => state.marketing);

  const [registerData, setRegisterData] = useState({
    infoState: { loading: false },
    marketSearch: ''
  });

  useEffect(() => {
    dispatch(marketingList(registerData?.marketSearch))
  }, [])

  const marketingData = useMemo(() => {
    return marketing?.response?.map(item => ({
      id: item?._id,
      value: item?.name,
    }));
  }, [marketing]);

  const retailerIniVal = {
    first_name: '',
    last_name: '',
    email: '',
    number: phone_number,
    shop_name: '',
    address: {
      availability_address: '',
      line1: '',
      line2: '',
      city: '',
      state: '',
      zipcode: '',
      country: '',
    },
    document: { uri: '', fileName: '', type: '' },
    shop_images: { uri: '', fileName: '', type: '' },
    lat: '',
    lng: '',
    referral: '',
    terms: false,
    policy: false
  };

  const marketIniVal = {
    first_name: '',
    last_name: '',
    email: '',
    number: phone_number,
    terms: false,
    policy: false
  };

  const formik = useFormik({
    initialValues: type?.key === "Retailer" ? retailerIniVal : marketIniVal,
    validationSchema: RegisterSchema(type?.key),
    enableReinitialize: true,
    onSubmit: (values) => {
      const payload = {
        first_name: values?.first_name,
        last_name: values?.last_name,
        email: values?.email,
        code: '+91',
        number: values?.number,
        role: type?.id,

        ...(type?.key === "Retailer" && {
          shop_name: values?.shop_name,
          line1: values?.address?.line1,
          line2: values?.address?.line2,
          city: values?.address?.city,
          state: values?.address?.state,
          zipcode: values?.address?.zipcode,
          country: values?.address?.country,
          lat: values?.lat,
          lng: values?.lng,
          file1: values?.document,
          file2: values?.shop_images,
          referral: values?.referral
        }),
      };

      setRegisterData({ infoState: { loading: true } });
      try {
        dispatch(authSignup(payload)).then((res) => {
          console.log('signup success', res);
          if (res?.payload?.status === 200 && !res?.payload?.data?.isExist) {
            showToast('success', 'Registration Successful');
            dispatch(authLogin({ phone: { code: '+91', number: values?.number } })).then((res) => {
              console.log('login success', res);
              if (res?.payload?.status === 200) {
                showToast('success', 'OTP sent successfully.');
                navigation.navigate('OtpScreen', {
                  phone: values?.number,
                  is_from: 'Register',
                  otp: res?.payload?.data?.otp
                });
              }
            })
          } else if (res?.payload?.data?.isExist) {
            showToast('error', res?.payload?.data?.message);
          } else {
            showToast('error', 'Registration Failed');
          }
        })
      } catch (err) {
        showToast('error', 'Something went wrong');
      } finally {
        setRegisterData({ infoState: { loading: false } });
      }
    },
  });

  const handlePress = async (url) => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      console.error("Don't know how to open URI: " + url);
    }
  }

  return (
    <>
      <KeyboardAvoidingContainer backgroundColor={ColorPalatte.whiteClr} isHeader headerComp={<SecondaryHeader isBack screenName="Create an Account" onPressBack={() => navigation.goBack()} />}>
        <View style={{ padding: 20, flexDirection: 'column', gap: 12, flex: 1, paddingBottom: 80 }}>
          <TextInput
            label="First Name"
            placeholder="Enter First Name"
            onChangeText={formik.handleChange('first_name')}
            onBlur={formik.handleBlur('first_name')}
            value={formik?.values?.first_name}
            error={formik?.touched?.first_name && formik?.errors?.first_name}
            isMandatory
          />

          <TextInput
            label="Last Name"
            placeholder="Enter Last Name"
            onChangeText={formik.handleChange('last_name')}
            onBlur={formik.handleBlur('last_name')}
            value={formik?.values?.last_name}
            error={formik?.touched?.last_name && formik?.errors?.last_name}
            isMandatory
          />

          <TextInput
            label="Email ID"
            placeholder="Enter Email"
            keyboardType="email-address"
            onChangeText={formik.handleChange('email')}
            onBlur={formik.handleBlur('email')}
            value={formik?.values?.email}
            error={formik?.touched?.email && formik?.errors?.email}
            isMandatory
          />

          <TextInput
            label="Phone Number"
            placeholder="Enter Phone Number"
            keyboardType="phone-pad"
            onChangeText={formik.handleChange('number')}
            onBlur={formik.handleBlur('number')}
            value={formik?.values?.number}
            error={formik?.touched?.number && formik?.errors?.number}
            isMandatory
          />

          {type?.key === "Retailer" && (
            <>
              <SearchDropdown
                label={'Referral Name'}
                placeholder="Search"
                isSearch={false}
                data={marketingData}
                onSelect={(el) => formik.setFieldValue('referral', el)}
                onChangeText={(val) => setRegisterData((prev) => ({ ...prev, marketSearch: val }))}
              />
              <TextInput
                label="Shop Name"
                placeholder="Enter Shop Name"
                onChangeText={formik.handleChange('shop_name')}
                onBlur={formik.handleBlur('shop_name')}
                value={formik?.values?.shop_name}
                error={formik?.touched?.shop_name && formik?.errors?.shop_name}
                isMandatory
              />

              <TextInput
                label="Address"
                placeholder="Select Address"
                value={formik?.values?.address?.availability_address}
                editable={false}
                isMandatory
                error={
                  formik?.touched?.address?.availability_address &&
                  formik?.errors?.address?.availability_address
                }
                onPressIn={() => {
                  navigation.navigate('GoogleMapScreen', {
                    onSelect: ({ address }) => {
                      formik.setFieldValue('address.availability_address', address?.availability_address || '');
                      formik.setValues({
                        ...formik.values,
                        address: { ...formik?.values?.address, ...address },
                        lat: address?.lat,
                        lng: address?.lng,
                      });
                    },
                  });
                }}
              />
              <MediaUpload
                label={'Upload a Document'}
                isMandatory
                placeholder='Click to upload a file'
                type='upload'
                onChangeText={file => {
                  formik.setFieldValue('document', {
                    uri: file?.uri,
                    fileName: file?.fileName || file?.name,
                    type: file?.type,
                  });
                  formik.setFieldTouched('document.uri', true);
                }}
                value={formik?.values?.document?.fileName}
                error={formik?.touched?.document?.uri && formik?.errors?.document?.uri}
              />

              <MediaUpload
                label="Upload Shop Image"
                isMandatory
                placeholder='Click to upload a file'
                type='upload'
                onChangeText={file => {
                  formik.setFieldValue('shop_images', {
                    uri: file?.uri,
                    fileName: file?.fileName || file?.name,
                    type: file?.type,
                  });
                  formik.setFieldTouched('shop_images.uri', true);
                }}
                value={formik?.values?.shop_images?.fileName}
                error={formik?.touched?.shop_images?.uri && formik?.errors?.shop_images?.uri}
              />
            </>
          )}

          <View style={{ flexDirection: 'column', gap: 4 }}>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <CheckboxComp
                value={formik.values.terms}
                onValueChange={value => formik.setFieldValue('terms', value)}
              />
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => handlePress('https://retailer.uzhavanconnect.com/terms-condition')}>
                <Typo type="label" title="Accept " />
                <Typo
                  type="label"
                  style={{ color: ColorPalatte.primaryClr, textDecorationLine: 'underline' }}
                  title="Terms and Conditions"
                />
              </TouchableOpacity>
            </View>
            {formik.submitCount > 0 && formik.errors.terms && (
              <Typo
                type="label"
                style={{ color: ColorPalatte.errorclr, fontSize: FontSize.fontSize12 }}
                title={formik.errors.terms}
              />
            )}
          </View>

          <View style={{ flexDirection: 'column', gap: 4 }}>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <CheckboxComp
                value={formik.values.policy}
                onValueChange={value => formik.setFieldValue('policy', value)}
              />
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => handlePress('https://retailer.uzhavanconnect.com/privacy-policy')}>
                <Typo type="label" title="Accept " />
                <Typo
                  type="label"
                  style={{ color: ColorPalatte.primaryClr, textDecorationLine: 'underline' }}
                  title="Privacy Policy"
                />
              </TouchableOpacity>
            </View>
            {formik.submitCount > 0 && formik.errors.policy && (
              <Typo
                type="label"
                style={{ color: ColorPalatte.errorclr, fontSize: FontSize.fontSize12 }}
                title={formik.errors.policy}
              />
            )}
          </View>

          {isVisible ? (
            <ButtonComp
              title="Create an Account"
              type="largePrimary"
              onPress={formik.handleSubmit}
              disable={registerData?.infoState?.loading}
            />
          ) : (
            <View style={{ position: 'absolute', width: '100%', bottom: 0, left: 20, paddingVertical: 20 }}>
              <ButtonComp
                title="Create an Account"
                type="largePrimary"
                onPress={formik.handleSubmit}
                disable={registerData?.infoState?.loading}
              />
            </View>
          )}
        </View>
      </KeyboardAvoidingContainer>
    </>
  );
};

export default RegisterScreen;
