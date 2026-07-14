import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { ColorPalatte, FontSize, FontStyle } from '../../../../Themes'
import { Typo } from '../../../../Components'

const AddressCard = ({ onChangeAddress, user = {} }) => {

  return (
    <View style={{ backgroundColor: ColorPalatte.cardBg, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 8, borderWidth: 1, borderColor: ColorPalatte.grey_50 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typo style={{ fontFamily: FontStyle.fontMedium }} type='h5' title='Address' />
        {user?.availability_address && (
          <TouchableOpacity onPress={onChangeAddress}>
            <Typo style={{ fontFamily: FontStyle.fontMedium, color: ColorPalatte.secondaryClr, fontSize: FontSize.fontSize14 }} title='Change' />
          </TouchableOpacity>
        )}
      </View>
      <View style={{ gap: 5, marginTop: 10 }}>
        {user?.availability_address ? (
          <>
            <Typo style={{ color: ColorPalatte.primartTxt, fontWeight: 'bold' }} title={user?.name} />
            <Typo
              title={user?.availability_address ?
                user?.availability_address
                :
                `${user?.address?.line1} ${user?.address.line2}, ${user?.address?.city}, ${user?.address?.state}, ${user?.address?.country}, ${user?.address?.zipcode}`}
              style={{ color: ColorPalatte.secondaryTxt }}
            />
            <Typo title={user?.phone_number} style={{ color: ColorPalatte.secondaryTxt }} />
          </>
        ) : (
          <>
            <Typo style={{ color: ColorPalatte.primartTxt, fontWeight: 'bold' }} title={user?.name} />
            <Typo
              title={user?.address}
              style={{ color: ColorPalatte.secondaryTxt }}
            />
          </>
        )}
      </View>
    </View>
  )
}

export default AddressCard
