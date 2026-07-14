import React, { useEffect, useRef, useState } from 'react';
import {
    TextInput,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Dimensions,
    Modal
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { Typo } from "../../Components";
import { ColorPalatte, FontSize, FontStyle } from '../../Themes';
import { UploadIcon, CloseIcon, SearchIcon, AddIcon } from '../../Config/ImgConfig';
// import { requestGalleryPermission } from '../../Utils/CommonFunctions';

const { height, width } = Dimensions.get('window')

const TextInputComp = ({
    placeholder = '',
    value,
    onChangeText,
    type = 'text', // 'text' | 'password' | 'search' | 'phonenumber' | 'upload'
    keyboardType = 'default',
    error = '',
    style = {},
    inputStyle = {},
    closeIcon = false,
    editable = true,
    label,
    isMandatory,
    selectionLimit = 1,
    onPressIn,
    paddingHori = true,
    ...rest
}) => {
    const [secure, setSecure] = useState(type === 'password');
    const [previewVisible, setPreviewVisible] = useState(false);
    const [fileData, setFileData] = useState(null);
    const [searchValue, setSearchValue] = useState(value || '');
    const debounceTimeout = useRef(null);

    useEffect(() => {
        if (type !== 'search') return;

        if (debounceTimeout.current) {
            clearTimeout(debounceTimeout.current);
        }

        debounceTimeout.current = setTimeout(() => {
            onChangeText(searchValue);
        }, 500); // 500ms debounce delay

        return () => {
            if (debounceTimeout.current) {
                clearTimeout(debounceTimeout.current);
            }
        };
    }, [searchValue]);

    const handleUploadPress = async () => {
        launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 }, (response) => {
            if (response?.assets && response?.assets?.length > 0) {
                const image = response?.assets?.[0];
                const image2 = response?.assets
                onChangeText(image);
                setFileData(image2);
            }
        });
    };

    const renderLeftIcon = () => {
        if (type === 'search') {
            return (
                <SearchIcon />
            );
        }
        if (type === 'phonenumber') {
            return (
                <View style={styles.phonePrefix}>
                    <Text style={styles.prefixText}>+91</Text>
                    <View style={styles.verticalDivider} />
                </View>
            );
        }
        return null;
    };

    const renderRightIcon = () => {
        if (type === 'password') {
            return (
                <TouchableOpacity onPress={() => setSecure(!secure)}>
                    <Icon
                        name={secure ? 'eye-off-outline' : 'eye-outline'}
                        size={20}
                        color={ColorPalatte.greyClr}
                        style={{ marginLeft: 8 }}
                    />
                </TouchableOpacity>
            );
        }
        if (type === 'upload') return null;
        if (type === 'search' && searchValue?.length > 0) {
            return (
                <TouchableOpacity onPress={() => setSearchValue('')}>
                    <MaterialIcons
                        name="close"
                        size={20}
                        color={ColorPalatte.greyClr}
                        style={{ marginLeft: 8 }}
                    />
                </TouchableOpacity>
            );
        }
        if (closeIcon && value?.length > 0) {
            return (
                <TouchableOpacity onPress={() => onChangeText('')}>
                    <MaterialIcons
                        name="close"
                        size={20}
                        color={ColorPalatte.greyClr}
                        style={{ marginLeft: 8 }}
                    />
                </TouchableOpacity>
            );
        }
        return null;
    };

    const getKeyboardType = () => {
        if (type === 'phonenumber') return 'phone-pad';
        if (type === 'search') return 'default';
        return keyboardType;
    };

    return (
        <>
            <View style={[style, { width: '100%', }]}>
                {label && (
                    <View style={styles.labelwrapper}>
                        <Typo title={label} style={styles.label} />
                        {isMandatory && (
                            <Text style={{ color: ColorPalatte?.errorclr, transform: [{ translateY: -2 }] }}>
                                *
                            </Text>
                        )}
                    </View>
                )}
                <View style={[styles.inputWrapper, { paddingHorizontal: paddingHori && 12, }]}>
                    {renderLeftIcon()}

                    {type === 'upload' ? (
                        <>
                            <View style={[styles.uploadBox, inputStyle]} activeOpacity={0.8} disabled={!editable}>
                                <View style={styles.uploadContent}>
                                    {type === 'upload' && fileData?.length && (
                                        <UploadIcon name="image" size={20} color={ColorPalatte.blackClr} style={{ marginRight: 8 }} />
                                    )}
                                    <Text style={{ flex: 1, color: value ? ColorPalatte.blackClr : ColorPalatte.placeHolderClr }} numberOfLines={1}>
                                        {value || placeholder}
                                    </Text>
                                </View>
                                {value?.length > 0 && (
                                    <TouchableOpacity
                                        onPress={() => {
                                            setFileData(null);
                                            onChangeText(null);
                                        }}>
                                        <CloseIcon name="close" size={20} color={ColorPalatte.blackClr} />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </>
                    ) : (
                        <>
                            {editable ? (
                                <TextInput
                                    style={[styles.input, inputStyle]}
                                    placeholder={placeholder}
                                    placeholderTextColor={ColorPalatte.placeHolderClr}
                                    // value={value}
                                    value={type === 'search' ? searchValue : value}
                                    // onChangeText={onChangeText}
                                    onChangeText={(text) =>
                                        type === 'search' ? setSearchValue(text) : onChangeText(text)
                                    }
                                    secureTextEntry={secure}
                                    keyboardType={getKeyboardType()}
                                    editable={editable}
                                    {...rest}
                                />
                            ) : (
                                <TouchableOpacity style={[styles.input, inputStyle, { justifyContent: 'center' }]} onPress={onPressIn} activeOpacity={0.8}>
                                    <Text style={{ color: value ? ColorPalatte.blackClr : ColorPalatte.placeHolderClr }}>
                                        {value || placeholder}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </>
                    )}

                    {renderRightIcon()}
                </View>

                {type === 'upload' && !fileData && (
                    <TouchableOpacity onPress={handleUploadPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: 5 }}>
                        <AddIcon />
                        <Text style={{ color: ColorPalatte.primaryClr, fontSize: FontSize.fontSize12, fontFamily: FontStyle.fontRegular }}>Add</Text>
                    </TouchableOpacity>
                )}

                {type === 'upload' && fileData?.length > 0 && (
                    <TouchableOpacity onPress={() => setPreviewVisible(true)}>
                        <Text style={styles.clickTxt} >Click to View</Text>
                    </TouchableOpacity>
                )}
                {error ? <Text style={styles.error}>{error}</Text> : null}

            </View>
            {previewVisible && fileData && (
                <Modal visible={previewVisible} transparent animationType="fade">
                    <View style={styles.modalWrapper}>
                        <TouchableOpacity style={{ ...StyleSheet.absoluteFillObject }} onPress={() => setPreviewVisible(false)} />
                        <TouchableOpacity style={{ alignItems: 'flex-end', marginRight: 20 }} onPress={() => setPreviewVisible(false)}>
                            <Ionicons name="close-circle-outline" color={ColorPalatte.whiteClr} size={28} />
                        </TouchableOpacity>
                        <View style={styles.modalContent}>
                            <Image source={{ uri: fileData?.[0]?.uri }} style={styles.previewImage} resizeMode="contain" />
                        </View>
                    </View>
                </Modal>
            )}
        </>
    );
};

const styles = StyleSheet.create({
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: ColorPalatte.whiteClr,
        borderWidth: 1,
        borderColor: ColorPalatte.grey_200,
    },
    input: {
        flex: 1,
        fontSize: FontSize.fontSize16,
        color: ColorPalatte.blackClr,
        padding: 12,
        fontFamily: FontStyle.fontRegular
    },
    uploadBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
        paddingVertical: 12,
    },
    uploadContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 8,
    },
    error: {
        color: ColorPalatte.errorclr,
        fontSize: FontSize.fontSize12,
        marginTop: 4,
        left: 5,
    },
    phonePrefix: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 8,
    },
    prefixText: {
        fontSize: FontSize.fontSize16,
        color: ColorPalatte.blackClr,
        fontFamily: FontStyle.fontBold,
        marginRight: 6,
    },
    verticalDivider: {
        width: 1,
        height: 24,
        backgroundColor: ColorPalatte.grey_300,
    },
    label: {
        color: ColorPalatte.primartTxt,
        fontFamily: FontStyle.fontMedium,
        fontSize: FontSize.fontSize14,
    },
    labelwrapper: {
        marginBottom: 8,
        width: '100%',
        flexDirection: 'row',
        columnGap: 2,
    },
    clickTxt: {
        color: ColorPalatte.primaryClr,
        textDecorationLine: 'underline',
        fontFamily: FontStyle.fontRegular,
        fontSize: FontSize.fontSize12,
        paddingTop: 5
    },

    modalWrapper: {
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        zIndex: 999,
    },
    modalContent: {
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
    },

    previewImage: {
        width: width * 0.8,
        height: height * 0.8,
        borderRadius: 8,
        marginBottom: 10,
    },
});

export default TextInputComp;
