import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { StyleSheet, View, ScrollView, Image, Dimensions } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useDispatch } from 'react-redux'
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ColorPalatte, FontSize, FontStyle } from '../../Themes'
import { ButtonComp, SecondaryHeader, StatusBarComp, Typo } from '../../Components'
import { PriceDetails } from '../Order/Components'
import { PaymentMethods } from './Components'
import { Cash } from '../../Config/ImgConfig'
import NoPaymentIcon from "../../Assets/Images/noPayementIcon.png"
import { paymentOptions, proceedPayment } from '../../Redux/Action/Payments'
import { showToast } from '../../Utils/Helper/toastHelper'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('screen')

const PaymentScreen = ({ route }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { data, is_from } = route.params;
    const insets = useSafeAreaInsets()

    const [paymentData, setPaymentData] = useState({
        paymentMethod: [],
        selectedPayment: {},
        paymentDetails: {}
    })

    useFocusEffect(
        useCallback(() => {
            dispatch(paymentOptions()).then((res) => {
                if (res?.payload?.status === 200) {
                    const data = res?.payload?.data?.response?.paymentOptions?.map((el) => ({
                        id: el?.id,
                        image: el?.image,
                        method: el?.method,
                        subName: el?.subName
                    }))
                    const paymentDetails = {
                        credit: res?.payload?.data?.credit,
                        status: res?.payload?.data?.status,
                        email: res?.payload?.data?.response?.email,
                        name: res?.payload?.data?.response?.name,
                        phone: res?.payload?.data?.response?.phone,
                    }
                    setPaymentData((prev) => ({ ...prev, paymentMethod: data, paymentDetails: paymentDetails }))
                } else if (!res?.payload.status) {
                    showToast('error', res?.payload.message)
                } else {
                    showToast('error', res?.payload.message)
                }
            })
        }, [])
    );

    const priceDetails = useMemo(() => (
        <PriceDetails
            data={data?.products}
            deliveryCharges={data?.deliveryCharges}
            totalPrice={data?.deliveryTotal + (data?.deliveryCharges || 0)}
            isOpen={false}
        />
    ), [data]);

    const handlePayment = useCallback(() => {

        const payload = {
            paymentMethod: paymentData?.selectedPayment?.subName,
            timeSlot: data?.timeSlot,
            delivery_charges: data?.deliveryCharges,
            // credits: paymentData?.paymentDetails?.credit,
            credits: data?.deliveryTotal + (data?.deliveryCharges || 0),
            orderId: data?.orderId
        }
        dispatch(proceedPayment(payload)).then(async (res) => {
            if (res?.payload?.status === 200) {
                if (res?.payload?.data?.status === false) {
                    showToast('error', res?.payload?.data?.message)
                } else {
                    await AsyncStorage.removeItem('@products');
                    navigation.navigate('SuccessScreen', {
                        message: 'Successfully Order Placed',
                        is_from: is_from
                    })
                }
            } else {
                showToast('error', res?.payload?.message || 'Something went wrong')
            }
        })
    }, [data, paymentData])

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr, padding: 20 }}>
            <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
            <SecondaryHeader isBack screenName={'Payment'} onPressBack={() => navigation.goBack()} />
            <View style={{ paddingVertical: 20, gap: 20, flex: 1 }}>
                {paymentData?.paymentMethod?.length > 0 ? (
                    <ScrollView contentContainerStyle={{ gap: 20, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
                        {priceDetails}

                        <View>
                            <Typo type='h5' title={'Select Your Payment Method'} />
                            <PaymentMethods
                                data={paymentData?.paymentMethod}
                                onSelect={(val) => {
                                    setPaymentData((prev) => ({ ...prev, selectedPayment: val }))
                                }}
                            />
                        </View>
                    </ScrollView>
                ) : (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
                        <Image source={require('../../Assets/Images/noPayementIcon.png')} style={{ width: width * 0.5, height: height * 0.3 }} resizeMode='contain' />
                        <View style={{ alignItems: 'center', gap: 4 }}>
                            <Typo style={{ fontSize: FontSize.fontSize16, fontFamily: FontStyle.fontMedium, textAlign: 'center' }} title="No sufficent credits available" />
                            <Typo style={{ fontSize: FontSize.fontSize14, fontFamily: FontStyle.fontMedium, color: ColorPalatte.grey_400, textAlign: 'center' }} title="You’re unable to access payment options at this moment." />
                        </View>
                        <View style={{ width: width * 0.4 }}>
                            <ButtonComp
                                type="mediumPrimary"
                                title="Back to Home"
                                onPress={() => navigation.navigate('BottomTab', { screen: 'Home' })}
                            />
                        </View>
                    </View>
                )}

                {Object?.keys(paymentData?.selectedPayment)?.length > 0 && (
                    <View style={{ position: 'absolute', bottom: 20, width: '100%' }}>
                        <ButtonComp onPress={handlePayment} type='largePrimary' title='Place Order' />
                    </View>
                )}
            </View>
        </SafeAreaView>
    )
}

export default PaymentScreen
