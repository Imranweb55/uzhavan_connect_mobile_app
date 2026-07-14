import React, { useCallback, useEffect, useState } from 'react'
import { StyleSheet, View, ScrollView } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useDispatch } from 'react-redux'

import { ColorPalatte, FontSize, FontStyle } from '../../../../Themes'
import { ButtonComp, OrderCard, SecondaryHeader, StatusBarComp, StatusTracking, Typo } from '../../../../Components'
import { downloadInvoice, orderDetails } from '../../../../Redux/Action/Order'
import PriceDetails from '../PriceDetails'
import { OrderDetailLoader } from '../../../../Loader'
import { downloadAndOpenFile } from '../DownloadInvoice'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { showToast } from '../../../../Utils/Helper/toastHelper'

const OrderDetailScreen = ({ route }) => {
    const { id, deliveryStatus: initialDeliveryStatus } = route.params
    const navigation = useNavigation()
    const dispatch = useDispatch()

    const [orderData, setOrderDetails] = useState({
        order: [],
        loading: false,
        isDownloadInvoice: false
    })

    // ✅ FIX — deliveryStatus is now kept fresh from API, not stale from route.params
    const [deliveryStatus, setDeliveryStatus] = useState(initialDeliveryStatus)

    const insets = useSafeAreaInsets()

    useFocusEffect(
        useCallback(() => {
            setOrderDetails((prev) => ({ ...prev, loading: true }))
            dispatch(orderDetails({ id: id })).then((res) => {
                if (res?.payload?.status === 200) {
                    const data = res?.payload?.data?.response?.map((el) => ({
                        delivery_address: el?.delivery_address,
                        delivery_charges: el?.delivery_charges,
                        grand_total: el?.grand_total,
                        id: el?.id,
                        order_id: el?.order_id,
                        retailer: el?.retailer,
                        sub_total: el?.sub_total,
                        cartDetail: el?.cartDetail
                    }));

                    setOrderDetails((prev) => ({
                        ...prev,
                        order: data,
                        loading: false
                    }));

                    // ✅ FIX — Update deliveryStatus from API response (fresh data)
                    const freshStatus = res?.payload?.data?.response?.[0]
                    if (freshStatus?.order_status || freshStatus?.outofDelivery !== undefined) {
                        setDeliveryStatus({
                            order_status: freshStatus?.order_status,
                            outofDelivery: freshStatus?.outofDelivery
                        })
                    }
                } else {
                    setOrderDetails((prev) => ({ ...prev, loading: false }))
                }
            });
        }, [id, dispatch])
    );

    const handleDownloadInvoice = () => {
        setOrderDetails((prev) => ({ ...prev, isDownloadInvoice: true }))
        dispatch(downloadInvoice({ orderId: id })).then(async (res) => {
            setOrderDetails((prev) => ({ ...prev, isDownloadInvoice: true }))
            if (res?.payload.status) {
                setOrderDetails((prev) => ({ ...prev, isDownloadInvoice: false }))
                const fileUrl = res?.payload?.data?.response?.filepath
                const fileName = res?.payload?.data?.response?.filename
                await downloadAndOpenFile({ fileUrl, fileName });
            } else {
                setOrderDetails((prev) => ({ ...prev, isDownloadInvoice: false }))
                showToast('error', res?.payload?.message)
            }
        })
    }

    // Track Driver button shows ONLY when:
    // - order_status is "In Progress"  (admin accepted the order)
    // - outofDelivery === 2            (admin clicked "Out for Delivery")
    const showTrackDriver =
        deliveryStatus?.order_status?.toLowerCase() === 'in progress' &&
        Number(deliveryStatus?.outofDelivery) === 2

    return (
        <SafeAreaView style={styles.container}>
            <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
            <SecondaryHeader isBack screenName={'Orders'} onPressBack={() => navigation.goBack()} />

            {orderData?.loading ? (
                <OrderDetailLoader />
            ) : (
                // ✅ FIX — paddingBottom big enough so buttons don't overlap content
                <ScrollView
                    contentContainerStyle={{ paddingVertical: 20, gap: 10, paddingBottom: 100 }}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Order Placed By + Order ID */}
                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Typo style={[styles.header, { color: ColorPalatte.grey_300 }]} title={'Order Placed By : '} />
                            <Typo style={[styles.header, { color: ColorPalatte.secondaryTxt }]} title={orderData?.order?.[0]?.retailer} />
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Typo style={[styles.header, { color: ColorPalatte.grey_300 }]} title={'Order ID : '} />
                            <Typo style={[styles.header, { color: ColorPalatte.secondaryTxt }]} title={`${orderData?.order?.[0]?.order_id}`} />
                        </View>
                        <OrderCard isOrder={false} data={orderData?.order?.[0]} />
                    </View>

                    {/* Order Status Tracking */}
                    <View style={{ gap: 5 }}>
                        <Typo type='h5' title={'Orders Status'} />
                        <StatusTracking deliveryStatus={deliveryStatus} />
                    </View>

                    {/* ✅ FIX — Track Driver button INSIDE ScrollView, shows only when out for delivery */}
                    {showTrackDriver && (
                        <View style={{ gap: 5 }}>
                            <Typo type='h5' title={'Live Tracking'} />
                            <ButtonComp
                                onPress={() => navigation.navigate('LiveTrackingScreen', {
                                    orderId: id,
                                    deliveryAddress: orderData?.order?.[0]?.delivery_address,
                                    deliveryLat: orderData?.order?.[0]?.delivery_lat,
                                    deliveryLng: orderData?.order?.[0]?.delivery_lng,
                                })}
                                type='largePrimary'
                                title='🚗 Track Driver'
                            />
                        </View>
                    )}

                    {/* Delivery Details */}
                    <View style={{ gap: 5 }}>
                        <Typo type='h5' title={'Delivery Details'} />
                        <View style={styles.addressWrapper}>
                            <Typo style={{ fontFamily: FontStyle.fontMedium }} title={orderData?.order?.[0]?.retailer} />
                            <Typo style={{ color: ColorPalatte.secondaryTxt }} title={orderData?.order?.[0]?.delivery_address} />
                        </View>
                    </View>

                    {/* Price Details */}
                    <View style={{ gap: 5 }}>
                        <Typo type='h5' title={'Price Details'} />
                        {orderData?.order?.length > 0 && (
                            <PriceDetails
                                data={orderData?.order?.[0]?.cartDetail}
                                deliveryCharges={orderData?.order?.[0]?.delivery_charges}
                                totalPrice={orderData?.order?.[0]?.grand_total}
                            />
                        )}
                    </View>
                </ScrollView>
            )}

            {/* Download Invoice — fixed at bottom */}
            <View style={{ position: 'absolute', bottom: insets.bottom + 20, width: '100%', left: 20, right: 20, backgroundColor: '#FFFFFF' }}>
                <ButtonComp onPress={handleDownloadInvoice} type='largePrimary' title='Download Invoice' disable={orderData?.isDownloadInvoice} />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorPalatte.whiteClr,
        padding: 20,
    },
    header: {
        fontSize: FontSize.fontSize14,
    },
    addressWrapper: {
        backgroundColor: ColorPalatte.cardBg,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: ColorPalatte.grey_50
    },
})

export default OrderDetailScreen
