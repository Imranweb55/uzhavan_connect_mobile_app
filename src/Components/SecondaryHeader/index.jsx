import React from 'react'
import { View, TouchableOpacity, StyleSheet } from 'react-native'

import { BackIcon } from '../../Config/ImgConfig'
import { Typo } from "../../Components"
import { ColorPalatte, FontStyle } from '../../Themes';

const SecondaryHeader = ({ isBack, screenName, onPressBack, isClear, onClear }) => {
    return (
        <View style={{ flexDirection: 'row', alignItems: "center", position: 'relative', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: "center", position: 'relative' }}>
                {isBack && (
                    <TouchableOpacity onPress={onPressBack}>
                        <BackIcon />
                    </TouchableOpacity>
                )}

                {screenName && (
                    <Typo type='h3' title={screenName} />
                )}
            </View>

            {isClear && (
                <TouchableOpacity onPress={onClear}>
                    <Typo style={styles.clearAll} title={'Clear All'} />
                </TouchableOpacity>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    clearAll: {
        fontFamily: FontStyle.fontMedium,
        color: ColorPalatte.secondaryClr
    }
})

export default SecondaryHeader
