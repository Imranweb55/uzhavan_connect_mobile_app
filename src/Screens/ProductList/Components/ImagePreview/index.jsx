import React, { useCallback } from 'react'
import { Dimensions, FlatList, Image, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import { VITE_BASE_URL } from "@env"
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { ColorPalatte, FontStyle } from '../../../../Themes';
import { Typo } from '../../../../Components';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window')

const PreviewImage = ({ route }) => {
    const navigation = useNavigation()
    const { images, isSoldOut } = route.params;

    const renderImage = useCallback(({ item }) => {
        return (
            <Image
                source={{ uri: `${VITE_BASE_URL}${item}` }}
                style={{ width: width - 40, height: height * 0.5, borderRadius: 10 }}
                resizeMode='cover'
            />
        )
    }, [images])

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr }}>
            {isSoldOut && (
                <View style={{ position: 'absolute', top: (height * 0.2) - 20, left: 20 }}>
                    <Typo type='h2' title='Sold Out!' />
                    <Typo style={{ color: ColorPalatte.secondaryTxt }} title="Here's what you missed" />
                </View>
            )}
            <FlatList
                data={images}
                renderItem={renderImage}
                keyExtractor={(index) => index}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToAlignment="center"
                decelerationRate="fast"
                bounces={true}
                contentContainerStyle={{ paddingHorizontal: 20, gap: 20, justifyContent: 'center', alignItems: "center" }}
            />
            <TouchableOpacity
                style={{
                    position: 'absolute',
                    bottom: width * 0.3,
                    right: (width * 0.4) + 10,
                    zIndex: 1,
                    backgroundColor: ColorPalatte.whiteClr,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 5,
                    borderWidth: 1,
                    borderRadius: 4,
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    borderColor: ColorPalatte.primaryClr
                }}
                onPress={() => navigation.goBack()}
            >
                <MaterialCommunityIcons name="location-exit" color={ColorPalatte.primaryClr} size={18} />
                <Typo style={{ color: ColorPalatte.primaryClr, fontFamily: FontStyle.fontMedium }} title={'Exit'} />
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export default PreviewImage
