import React, { useState, useEffect, useRef } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import { VITE_BASE_URL } from "@env"
import { TextInput, Typo } from "../../Components"
import { ColorPalatte, FontStyle } from '../../Themes';
import { DecrementIcon, DeleteIcon, DisableDecrementIcon, DisableIncrementIcon, IncrementIcon } from '../../Config/ImgConfig';
import { showToast } from '../../Utils/Helper/toastHelper';

const ProductCard = ({ data, onQuantityChange, isDelete, onDelete, tailWidth, ellipsis = false }) => {
    const { name, price, unit, items_left, image, quantity = 0, mult_images } = data;
    const navigation = useNavigation();
    const [qty, setQty] = useState(quantity);
    const debounceTimer = useRef(null);
    const [isEditingQty, setIsEditingQty] = useState(false);
    const inputRef = useRef(null);
    const isSoldOut = items_left === 0;

    useEffect(() => {
        if (quantity !== qty) {
            setQty(quantity);
        }
    }, [quantity]);

    const increaseQty = () => {
        if (qty < items_left) {
            setQty(prev => prev + 1);
        } else {
            showToast('error', `Only ${items_left} item${items_left > 1 ? 's' : ''} available`);
        }
    };

    const decreaseQty = () => {
        setQty(prev => (prev > 1 ? prev - 1 : 0));
    };

    useEffect(() => {
        if (isSoldOut) return;
        if (debounceTimer.current) clearTimeout(debounceTimer.current);

        debounceTimer.current = setTimeout(() => {
            onQuantityChange?.({ ...data, quantity: qty });
        }, 300);
    }, [qty]);

    useEffect(() => {
        return () => {
            if (debounceTimer.current) clearTimeout(debounceTimer.current);
        };
    }, []);

    const totalPrice = qty === 0 ? price : price * qty;

    const renderImage = ({ item, index }) => {
        const extraCount = mult_images?.length - 3;
        const showOverlay = index === 2 && extraCount > 0;

        return (
            <View style={{ position: 'relative' }}>
                <Image
                    source={{ uri: `${VITE_BASE_URL}${item}` }}
                    resizeMode="cover"
                    style={[styles.imageInner, isSoldOut && { opacity: 0.4 }]}
                />
                {showOverlay && (
                    <View style={[styles.overlay, isSoldOut && { opacity: 0.5 }]}>
                        <Text style={styles.overlayText}>+{extraCount}</Text>
                    </View>
                )}
            </View>
        )

    }

    return (
        <View style={styles.card}>
            <TouchableOpacity
                style={{ justifyContent: 'center', alignItems: 'center', gap: 5 }}
                onPress={() => {
                    if (mult_images?.filter(img => img && img?.trim() !== '')?.length > 0) {
                        navigation.navigate('PreviewImage', { images: mult_images, isSoldOut: isSoldOut })
                    } else {
                        navigation.navigate('PreviewImage', { images: [image] })
                        // showToast('error', 'No Preview Available')
                    }
                }}
            >
                <Image
                    source={
                        image ? { uri: `${VITE_BASE_URL}${image}` } : require('../../Assets/Images/otp_bg.jpg')
                    }
                    style={[styles.image, isSoldOut && { opacity: 0.4 }]}
                    resizeMode="cover"
                />
                {mult_images?.filter(img => img && img?.trim() !== '')?.length > 0 && (
                    <FlatList
                        data={mult_images?.slice(0, 3)}
                        renderItem={renderImage}
                        horizontal
                        contentContainerStyle={{ gap: 4 }}
                        keyExtractor={(item, index) => `${item}-${index}`}
                    />
                )}
            </TouchableOpacity>

            <View style={{
                flex: 1,
                marginLeft: 12,
            }}>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Typo tailWidth={isSoldOut ? 130 : tailWidth} ellipsis={isSoldOut ? true : ellipsis} style={isSoldOut && { color: ColorPalatte.disableTxt }} type='h5' title={name}
                    />
                    {isSoldOut && (
                        <View style={styles.soldOutBadge}>
                            <Text style={styles.soldOutText}>Sold Out</Text>
                        </View>
                    )}
                    {isDelete && (
                        <TouchableOpacity onPress={() => onDelete?.(data)}>
                            <DeleteIcon />
                        </TouchableOpacity>
                    )}
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Typo style={isSoldOut && { color: ColorPalatte.disableTxt }} type='h6' title={`₹${price}`} />
                    <Typo style={isSoldOut && { color: ColorPalatte.disableTxt }} type='label' title={`/${unit}`} />
                </View>

                {isSoldOut ? (
                    <>
                        <Typo
                            style={{
                                color: ColorPalatte.disableTxt,
                                fontFamily: FontStyle.fontMedium
                            }}
                            type='label'
                            title={`0 item Left`}
                        />
                    </>
                ) : (
                    <Typo
                        style={{
                            color: ColorPalatte.primaryClr,
                            fontFamily: FontStyle.fontMedium
                        }}
                        type='label'
                        title={`${items_left} item${items_left > 1 ? 's' : ''} Left`}
                    />
                )}

                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 10,
                }}>
                    <Typo style={isSoldOut ? { fontFamily: FontStyle.fontBold, color: ColorPalatte.disableTxt } : { fontFamily: FontStyle.fontBold }} type='h4' title={`₹${totalPrice.toFixed(1)}`} />

                    <View style={styles.counter}>
                        <TouchableOpacity disabled={isSoldOut} onPress={decreaseQty}>
                            {isSoldOut ? <DisableDecrementIcon /> : <DecrementIcon />}
                        </TouchableOpacity>
                        {isEditingQty ? (
                            <TextInput
                                ref={inputRef}
                                style={styles.qtyWrapper}
                                inputStyle={{ padding: 0, marginLeft: 6, fontSize: 18, height: 27 }}
                                value={qty}
                                paddingHori={false}
                                onChangeText={(text) => {
                                    const parsed = parseInt(text, 10);
                                    if (!isNaN(parsed)) {
                                        if (parsed > items_left) {
                                            showToast('error', `Only ${items_left} item${items_left > 1 ? 's' : ''} available`);
                                            setQty(items_left);
                                        } else {
                                            setQty(parsed);
                                        }
                                    } else {
                                        setQty(0);
                                    }
                                }}

                                onBlur={() => setIsEditingQty(false)}
                                keyboardType="number-pad"
                                maxLength={3}
                                autoFocus
                            />
                        ) : (
                            <TouchableOpacity onPress={() => !isSoldOut && setIsEditingQty(true)}>
                                <Typo
                                    style={
                                        isSoldOut
                                            ? { fontFamily: FontStyle.fontBold, color: ColorPalatte.disableTxt }
                                            : styles.qty
                                    }
                                    type="h5"
                                    title={qty}
                                />
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity disabled={isSoldOut} onPress={increaseQty}>
                            {isSoldOut ? <DisableIncrementIcon /> : <IncrementIcon />}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default ProductCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: ColorPalatte.cardBg,
        borderRadius: 12,
        flexDirection: 'row',
        padding: 12,
        alignItems: 'center',
        // marginVertical: 8,
        borderWidth: 1,
        borderColor: ColorPalatte.grey_50
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 8,
    },
    imageInner: {
        width: 24,
        height: 20,
        borderRadius: 4,
    },
    counter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    soldOutText: {
        color: ColorPalatte.errorclr,
        fontSize: 12,
        fontFamily: FontStyle.fontRegular,
        borderWidth: 1,
        borderColor: ColorPalatte.errorclr,
        paddingHorizontal: 6,
        paddingVertical: 4,
        borderRadius: 4,
    },
    qty: {
        fontFamily: FontStyle.fontBold,
        color: ColorPalatte.primartTxt,
        borderWidth: 1,
        borderColor: ColorPalatte.grey_200,
        borderRadius: 4,
        textAlign: 'center',
        padding: 4
    },
    qtyWrapper: {
        maxWidth: 26,
        textAlign: 'center',
        borderWidth: 0,
        height: 27,
        justifyContent: 'center',
        marginBottom: 0
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
        height: 20
    },
    overlayText: {
        color: ColorPalatte.whiteClr,
        fontFamily: FontStyle.fontRegular,
        fontSize: 14,
    },
});
