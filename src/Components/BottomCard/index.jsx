import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ColorPalatte, FontStyle } from '../../Themes';
import { Typo } from '../../Components';
import { RightIcon } from '../../Config/ImgConfig';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const BottomCard = ({ items = [], onPress, btnTitle = 'Add to Cart', isRight = false, isTotal = true, isFrom = false, page = '', deliveryCharges = 0 }) => {
    const translateY = useRef(new Animated.Value(100)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const insets = useSafeAreaInsets()

    // useEffect(() => {
    //     if (items?.length > 0) {
    //         Animated.parallel([
    //             Animated.spring(translateY, {
    //                 toValue: 0,
    //                 useNativeDriver: true,
    //             }),
    //             Animated.timing(opacity, {
    //                 toValue: 1,
    //                 duration: 250,
    //                 useNativeDriver: true,
    //             }),
    //         ]).start();
    //     } else {
    //         Animated.parallel([
    //             Animated.timing(translateY, {
    //                 toValue: 100,
    //                 duration: 200,
    //                 useNativeDriver: true,
    //             }),
    //             Animated.timing(opacity, {
    //                 toValue: 0,
    //                 duration: 150,
    //                 useNativeDriver: true,
    //             }),
    //         ]).start();
    //     }
    // }, [items?.length]);

    const finalTotal = useMemo(() => {
        if (!items || items?.length === 0) {
            return 0;
        }

        let itemsTotal = 0;

        items?.forEach((item, index) => {
            const qty = Number(item?.quantity ?? 1);
            const price = isFrom ? Number(item?.price ?? 0) : Number(item?.total ?? 0);
            const subtotal = isFrom ? Number(item?.price ?? 0) * Number(item?.quantity ?? 1): Number(item?.total ?? 0);
            itemsTotal += subtotal;
        });
        if (page === "checkout") {
            const finalValue = itemsTotal + Number(deliveryCharges ?? 0);
            return finalValue;
        }
        
        return itemsTotal;
    }, [items, isFrom, page, deliveryCharges]);


    return (
        <View style={[styles.container, { bottom: page === 'checkout' ? insets.bottom + 20 : 20, left: 20, right: 20 }]}>
            <View>
                {isTotal && (
                    <Typo title={`Total ${items.length} item${items.length > 1 ? 's' : ''}`} />
                )}
                <Typo type='h3' title={`₹${(finalTotal).toFixed(2)}`} />
            </View>

            <TouchableOpacity onPress={onPress}>
                <View style={styles.button}>
                    <Typo style={{ fontFamily: FontStyle.fontBold, color: ColorPalatte.whiteClr }} title={btnTitle} />
                    {isRight && (
                        <RightIcon />
                    )}
                </View>
            </TouchableOpacity>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        backgroundColor: ColorPalatte.whiteClr,
        position: 'absolute',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,

        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 6,
        borderWidth: 0.5,
        borderColor: ColorPalatte.grey_100,
    },
    button: {
        backgroundColor: ColorPalatte.primaryClr,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 13,
        paddingVertical: 10,
        borderRadius: 8,
    },
});

export default BottomCard