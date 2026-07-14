import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import { ColorPalatte, FontSize, FontStyle } from '../../Themes'
import { SecondaryHeader, StatusBarComp, Typo } from '../../Components'
import { useNavigation } from '@react-navigation/native'
import { View } from 'react-native'
import { NoLedgerIcon } from '../../Config/ImgConfig'

const LedgerScreen = () => {
    const navigation = useNavigation()

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr, padding: 20 }}>
            <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
            <SecondaryHeader isBack screenName='Ledger' onPressBack={() => navigation.goBack()} />

            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
                <NoLedgerIcon />
                <View style={{ alignItems: 'center', gap: 5 }}>
                    <Typo style={{ fontSize: FontSize.fontSize16, fontFamily: FontStyle.fontMedium }} title="Oops! Couldn’t Find any Transactions" />
                    <Typo style={{ textAlign: 'center', fontSize: FontSize.fontSize14, fontFamily: FontStyle.fontMedium, color: ColorPalatte.grey_400 }} title="Your ledger is currently empty. Get started by adding your first entry." />
                </View>
            </View>
        </SafeAreaView>
    )
}

export default LedgerScreen
