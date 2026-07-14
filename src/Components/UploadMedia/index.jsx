import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Dimensions,
    Modal
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary } from 'react-native-image-picker';

import { Typo } from "../../Components";
import { ColorPalatte, FontSize, FontStyle } from '../../Themes';
import { UploadIcon, CloseIcon } from '../../Config/ImgConfig';

const { height, width } = Dimensions.get('window');

const MediaUpload = ({
    placeholder = '',
    value,
    onChangeText,
    type = 'text',
    keyboardType = 'default',
    error = '',
    style = {},
    inputStyle = {},
    closeIcon = false,
    editable = true,
    label,
    isMandatory,
    selectionLimit = 1,
    paddingHori = true,
    ...rest
}) => {

    const [previewVisible, setPreviewVisible] = useState(false);
    const [fileData, setFileData] = useState(null);

    const handleUploadPress = async () => {
        launchImageLibrary(
            { mediaType: 'photo', selectionLimit },
            (response) => {
                if (response?.assets && response.assets.length > 0) {
                    const image = response.assets[0];
                    setFileData(response.assets);
                    onChangeText(image);
                }
            }
        );
    };

    const renderRightIcon = () => {
        if (closeIcon && value) {
            return (
                <TouchableOpacity onPress={() => onChangeText(null)}>
                    <MaterialIcons name="close" size={20} color={ColorPalatte.greyClr} style={{ marginLeft: 8 }} />
                </TouchableOpacity>
            );
        }
        return null;
    };

    return (
        <>
            <View style={[style, { width: '100%' }]}>
                {label && (
                    <View style={styles.labelwrapper}>
                        <Typo title={label} style={styles.label} />
                        {isMandatory && (
                            <Text style={{ color: ColorPalatte.errorclr }}> *</Text>
                        )}
                    </View>
                )}

                {!fileData && (
                    <TouchableOpacity onPress={handleUploadPress} disabled={!editable} style={[styles.inputWrapper, { paddingHorizontal: paddingHori ? 12 : 0 }]}>
                        <View style={[styles.uploadBox, inputStyle]}>
                            <View style={styles.uploadContent}>
                                <Text numberOfLines={1} style={{ flex: 1, color: value ? ColorPalatte.blackClr : ColorPalatte.placeHolderClr }}>
                                    {value?.fileName || placeholder}
                                </Text>
                                <UploadIcon size={20} color={ColorPalatte.blackClr} />
                            </View>
                        </View>

                        {renderRightIcon()}
                    </TouchableOpacity>
                )}

                {fileData && (
                    <TouchableOpacity style={styles.fileRow} onPress={() => setPreviewVisible(true)}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <Image source={{ uri: fileData?.[0]?.uri }} style={styles.previewThumb} resizeMode="cover" />
                            <View style={{ flexDirection: 'column', gap: 4 }}>
                                <Typo title={fileData?.[0]?.fileName} type="p" style={{ color: ColorPalatte.primartTxt, fontSize: FontSize.fontSize14 }} tailWidth={width * 0.6} ellipsis />
                                <Typo title={`${(fileData?.[0]?.fileSize / 1024).toFixed(1)} KB`} type='p' style={{ fontSize: FontSize.fontSize12 }} />
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={() => {
                                setFileData(null);
                                onChangeText(null);
                            }}
                        >
                            <CloseIcon name="close" size={20} color={ColorPalatte.blackClr} />
                        </TouchableOpacity>
                    </TouchableOpacity>
                )}

                {error ? <Text style={styles.error}>{error}</Text> : null}
            </View>


            <Modal visible={previewVisible} transparent animationType="fade">
                <View style={styles.modalWrapper}>
                    <TouchableOpacity style={StyleSheet.absoluteFill} onPress={() => setPreviewVisible(false)} />

                    <TouchableOpacity style={{ alignItems: 'flex-end', marginRight: 20 }} onPress={() => setPreviewVisible(false)}>
                        <Ionicons name="close-circle-outline" size={30} color={ColorPalatte.whiteClr} />
                    </TouchableOpacity>
                    <View style={{alignItems:'center'}}>
                        <Image
                            source={{ uri: fileData?.[0]?.uri }}
                            style={styles.previewImage}
                            resizeMode="contain"
                        />
                    </View>


                </View>
            </Modal>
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
    fileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        padding: 8,
        borderRadius: 8,
        borderColor: ColorPalatte.grey_100,
        justifyContent: 'space-between'
    },
    previewThumb: {
        height: 50,
        width: 50,
        borderRadius: 6,
        backgroundColor: '#ddd',
    },
    labelwrapper: {
        marginBottom: 8,
        flexDirection: 'row',
    },
    label: {
        color: ColorPalatte.primartTxt,
        fontFamily: FontStyle.fontMedium,
        fontSize: FontSize.fontSize14,
    },
    error: {
        color: ColorPalatte.errorclr,
        fontSize: FontSize.fontSize12,
        marginTop: 4,
    },
    modalWrapper: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        // alignItems: 'center'
    },
    previewImage: {
        width: width * 0.8,
        height: height * 0.8,
        borderRadius: 8,
    },
});

export default MediaUpload;
