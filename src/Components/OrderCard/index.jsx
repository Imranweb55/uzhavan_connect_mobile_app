import React from 'react'
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { VITE_BASE_URL } from "@env"

import { ColorPalatte, FontSize, FontStyle } from '../../Themes'
import { Typo } from "../../Components"
import { BlackRIght } from '../../Config/ImgConfig'
import { formatList } from '../../Utils/Helper/formatHelper'
import { ColorCard } from './style'

const OrderCard = ({ data, onOrderPress, isOrder = true }) => {

    const getStatusColorKey = (status = '') => {
        switch (status.toLowerCase()) {
            case 'new order':
                return 'newOrder';
            case 'order packed':
                return 'orderPacked';
            case 'on the way':
                return 'onTheWay';
            case 'completed':
                return 'completed';
            default:
                return 'newOrder';
        }
    };

    const statusKey = getStatusColorKey(data?.order_status);
    const backgroundColor = ColorCard[`${statusKey}_bg`];
    const textColor = ColorCard[`${statusKey}_txt`];

    return (
        <TouchableOpacity style={styles.container} onPress={onOrderPress}>
            <Image
                source={
                    // data?.image ? { uri: `${VITE_BASE_URL}${data?.image}` } :
                    require('../../Assets/Images/otp_bg.jpg')
                }
                style={styles.image}
                resizeMode="cover"
            />
            <View style={{ flex: 1 }}>
                {isOrder ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typo
                            style={[styles.orderStatus, {
                                backgroundColor: backgroundColor,
                                color: textColor
                            }]}
                            title={data?.order_status}
                        />
                        <BlackRIght style={{ color: 'black' }} />
                    </View>
                ) : (
                    <Typo ellipsis={true} tailWidth={180} style={{ fontSize: FontSize.fontSize18, fontFamily: FontStyle.fontMedium }} title={data?.cartDetail?.length > 1 ? formatList(data?.cartDetail?.map((el) => el?.product)) : data?.cartDetail?.[0]?.product} />
                )}
                {isOrder ? (
                    <Typo tailWidth={170} ellipsis={false} style={styles.orderName} title={data?.productDetail?.length > 1 ? `${data?.productDetail?.[0]} +${data?.productDetail?.length - 1}` : data?.productDetail} />
                ) : (
                    <Typo style={styles.orderQty} title={`Qty: ${data?.cartDetail?.length}`} />
                )}
                {isOrder ? (
                    <Typo style={styles.orderId} title={`Order Id: ${data?.order_id}`} />
                ) : (
                    <Typo style={{ fontFamily: FontStyle.fontBold }} type='h4' title={`₹${data?.grand_total}`} />
                )}
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: ColorPalatte.cardBg,
        borderRadius: 12,
        flexDirection: 'row',
        padding: 12,
        marginVertical: 8,
        gap: 10,
        borderWidth: 1,
        borderColor: ColorPalatte.grey_50
    },
    image: {
        width: 93,
        height: 84,
        borderRadius: 8,
    },
    orderName: {
        fontSize: FontSize.fontSize16,
        color: ColorPalatte.secondaryTxt,
        fontFamily: FontStyle.fontMedium,
        paddingBottom: 15
    },
    orderId: {
        fontSize: FontSize.fontSize12,
        color: ColorPalatte.secondaryTxt,
        fontFamily: FontStyle.fontRegular,
    },
    orderQty: {
        fontSize: FontSize.fontSize12,
        color: ColorPalatte.grey_300,
        fontFamily: FontStyle.fontRegular,
        paddingBottom: 15
    },
    orderStatus: {
        fontSize: FontSize.fontSize12,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 8
    }
})

export default OrderCard
