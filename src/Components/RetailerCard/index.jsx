import React from 'react'
import { View } from 'react-native'
import { ButtonComp, Typo } from '../../Components'
import { ColorPalatte, FontStyle } from '../../Themes'

const RetailerCard = ({ onChangeRetailer, retailerData }) => {
    return (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: ColorPalatte.cardBg, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 }}>
            <View style={{ flexDirection: 'column', gap: 4 }}>
                <Typo title={Object.keys(retailerData)?.length > 0 ? retailerData?.name : 'No Retailers Added Yet'} style={{ fontFamily: FontStyle.fontMedium }} />
                <Typo numberOfLines={3} tailWidth={200} ellipsis title={Object.keys(retailerData)?.length > 0 ? retailerData?.address : 'Select your retailer to start ordering'} style={{ fontFamily: FontStyle.fontMedium, color: ColorPalatte.secondaryTxt }} />
            </View>
            <ButtonComp onPress={onChangeRetailer} title={Object.keys(retailerData)?.length > 0 ? 'Change' : 'Select'} type='smallPrimary' />
        </View>
    )
}

export default RetailerCard
