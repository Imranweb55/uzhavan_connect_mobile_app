import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { View, ScrollView, ActivityIndicator } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { BottomCard, SecondaryHeader, StatusBarComp, Typo } from '../../Components'
import { ColorPalatte } from '../../Themes'
import { AddressCard, TimeSlotCart } from './Components'
import { cartList, cartTimeslot } from '../../Redux/Action/Cart'
import { PriceDetails } from '../Order/Components'
import { getISTFullDate } from '../../Utils/Helper/formatHelper'
import { placeOrder } from '../../Redux/Action/Order'
import { showToast } from '../../Utils/Helper/toastHelper'
import useUserData from '../../Hooks/useFetchUser'
import { SafeAreaView } from 'react-native-safe-area-context'

const CheckoutScreen = ({ route }) => {
    const navigation = useNavigation();
    const { retailerDetail, userDetail } = route?.params || {};
    const dispatch = useDispatch();
    const { cart } = useSelector(state => state.cart);

    const { user: initialUser } = useUserData();
    const [checkoutData, setCheckoutData] = useState({
        timeSlot: [],
        selectedSlot: [],
        sheduledate: '',
        user: {
            name: '',
            email: '',
            token: '',
            user_id: '',
            phone_number: '',
            address: {},
            location: {},
            availability_address: '',
            role: 0
        },
    })

    useEffect(() => {
        if (initialUser && initialUser?.user_id) {
            setCheckoutData(prev => ({
                ...prev,
                user: initialUser,
            }));
        }
    }, [initialUser]);

    useFocusEffect(
        useCallback(() => {
            dispatch(cartList());
        }, [])
    );

    const mappedData = useMemo(() => {
        return cart?.response?.map((el) => ({
            parent_id: el?.id,
            quantity: el?.selectedQuantity,
            product_id: el?.product?.id,
            product: el?.product?.name,
            total: el?.total,
            totalQuantity: el?.product?.totalQuantity,
            unit: el?.product?.unit,
            // delivery_charges: cart?.delivery_charges ?? 0,
            price:el?.product?.price
        })) || [];
    }, [cart?.response, initialUser]);

    const priceDetails = useMemo(() => {
        const totalPrice = cart?.total + (cart?.delivery_charges ?? 0)
        return (
            <PriceDetails
                data={mappedData}
                deliveryCharges={cart?.delivery_charges}
                totalPrice={totalPrice}
            />
        )
    }, [mappedData, cart?.delivery_charges, cart?.total]);

    const handleCheckout = () => {
        const cartItems = mappedData?.map((el) => ({
            product_id: el?.product_id,
            quantity: el?.quantity,
            price: el?.price,
            total: el?.total
        }))

        const payload = {
            slottime: `${checkoutData?.selectedSlot?.starttime} - ${checkoutData?.selectedSlot?.endtime}`,
            cart_detail: cartItems,
            sub_total: cart?.total,
            grand_total: cart?.total + (cart?.delivery_charges ?? 0),
            delivery_charges: cart?.delivery_charges,
            location: checkoutData?.user?.location,
            sheduledate: checkoutData?.sheduledate,
            availability_address: userDetail?.role === 1 ? retailerDetail?.address : checkoutData?.user?.availability_address,
            ...(userDetail?.role === 1 ? { retailerId: retailerDetail?.id, address: retailerDetail?.address } : { address: checkoutData?.user?.address })
        }

        if (!checkoutData?.selectedSlot?.starttime || !checkoutData?.selectedSlot?.endtime || !checkoutData?.sheduledate) {
            showToast('error', 'Please select Slot Date for delivery');
            return;
        }

        dispatch(placeOrder(payload)).then((res) => {            
            if (res?.payload?.status === 200) {
                showToast('success', 'Please proceed with payment')
                setTimeout(() => {
                    navigation.navigate('PaymentScreen', {
                        data: {
                            products: mappedData,
                            deliveryCharges: cart?.delivery_charges,
                            deliveryTotal: cart?.total,
                            timeSlot: `${checkoutData?.selectedSlot?.starttime} - ${checkoutData?.selectedSlot?.endtime}`,
                            orderId: res?.payload?.data?.response
                        },
                        is_from: 'checkout'
                    })
                }, 1000)
            } else if (res?.payload?.status) {
                showToast('error', res?.payload?.message)
            } else {
                showToast('error', res?.payload?.message)
            }
        })
    }

    return (
        <SafeAreaView style={{ backgroundColor: ColorPalatte.whiteClr, padding: 20, flex: 1 }}>
            <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
            <SecondaryHeader isBack onPressBack={() => navigation.goBack()} screenName={'Checkout'} />
            <View style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={{ paddingVertical: 20, gap: 24, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                    {(Object.keys(checkoutData?.user || {})?.length > 0 ||
                        Object.keys(retailerDetail || {})?.length > 0) && (
                            <>
                                {Number(userDetail?.role) === 1 && (
                                    <AddressCard
                                        user={retailerDetail}
                                        role={userDetail?.role}
                                        onChangeAddress={() => {
                                            navigation.navigate('GoogleMapScreen', {
                                                onSelect: ({ location, address }) => {
                                                    setCheckoutData(prev => ({
                                                        ...prev,
                                                        user: {
                                                            ...prev.user,
                                                            location,
                                                            address,
                                                            availability_address: address?.availability_address || '',
                                                        },
                                                    }));
                                                },
                                            });
                                        }}
                                    />
                                )}

                                {Number(userDetail?.role) === 2 && Object.keys(checkoutData?.user?.address || {}).length > 0 && (
                                    <AddressCard
                                        user={checkoutData?.user}
                                        role={userDetail?.role}
                                        onChangeAddress={() => {
                                            navigation.navigate('GoogleMapScreen', {
                                                onSelect: ({ location, address }) => {
                                                    setCheckoutData(prev => ({
                                                        ...prev,
                                                        user: {
                                                            ...prev.user,
                                                            location,
                                                            address,
                                                            availability_address: address?.availability_address || '',
                                                        },
                                                    }));
                                                },
                                            });
                                        }}
                                    />
                                )}


                            </>
                        )}

                    <View style={{ gap: 5 }}>
                        <Typo type='h5' title={'Slot Date'} />
                        <TimeSlotCart
                            slotTime={checkoutData?.timeSlot}
                            onSlotDate={(fullDate) => {
                                setCheckoutData((prev) => ({ ...prev, sheduledate: getISTFullDate(fullDate) }))
                                dispatch(cartTimeslot({ timeDate: getISTFullDate(fullDate) })).then((res) => {
                                    if (res?.payload?.status === 200) {
                                        if (res?.payload?.data?.data?.length > 0) {
                                            const data = res?.payload?.data?.data?.map((el) => ({
                                                ...el,
                                                label: `${el?.starttime} - ${el?.endtime}`
                                            }));
                                            setCheckoutData((prev) => ({ ...prev, timeSlot: data }));
                                        } else {
                                            setCheckoutData((prev) => ({ ...prev, timeSlot: [] }));
                                            showToast('error', 'No slot available. Please contact Admin!')
                                        }
                                    } else {
                                        showToast('error', res?.payload?.message || 'Something went wrong')
                                    }
                                });
                            }}
                            onSlotTime={(slotObj) => {
                                setCheckoutData((prev) => ({
                                    ...prev,
                                    selectedSlot: slotObj
                                }))
                            }}
                        />
                    </View>
                    {priceDetails}
                </ScrollView>
            </View>
            <BottomCard
                onPress={handleCheckout}
                isTotal={false}
                items={mappedData}
                deliveryCharges={cart?.delivery_charges || 0}
                btnTitle='Proceed to Pay'
                page={'checkout'}
            />
        </SafeAreaView>
    )
}

export default CheckoutScreen
