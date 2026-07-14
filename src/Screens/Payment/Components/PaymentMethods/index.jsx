import React, { useState, useMemo, useCallback } from 'react'
import { View, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native'
import { VITE_BASE_URL } from "@env"

import { RadioButton, Typo } from '../../../../Components'
import { Cash } from '../../../../Config/ImgConfig';
import { ColorPalatte, FontStyle } from '../../../../Themes';

const PaymentMethods = ({ data, onSelect }) => {
    const [selectedValue, setSelectedValue] = useState(null);

    const renderCard = useCallback(({ item }) => {
        const isSelected = selectedValue === item?.id;

        return (
            <TouchableOpacity
                onPress={() => {
                    setSelectedValue(item?.id)
                    onSelect?.(item)
                }}
                activeOpacity={0.5}
                style={[styles.container, { backgroundColor: isSelected ? ColorPalatte.secondary_50 : ColorPalatte.bgClr, borderWidth: isSelected ? 1 : 0, borderColor: isSelected ? ColorPalatte.secondaryClr : '' }]}
            >
                <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
                    <RadioButton
                        value={isSelected}
                        onChange={() => {
                            setSelectedValue(item?.id);
                            onSelect?.(item);
                        }}
                        innerColor={isSelected ? ColorPalatte.secondaryClr : ColorPalatte.primaryClr}
                        outerColor={isSelected ? ColorPalatte.secondaryClr : ColorPalatte.primaryClr}
                    />
                    <Typo style={{ fontFamily: FontStyle.fontMedium }} title={item?.method} />
                </View>
                <Cash />
            </TouchableOpacity>
        );
    }, [selectedValue, onSelect]);

    return (
        <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            renderItem={renderCard}
        />
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'space-between',
        flexDirection: 'row',
        paddingVertical: 16,
        paddingHorizontal: 12,
        borderRadius: 8,
        marginVertical: 10
    },
})

export default PaymentMethods
