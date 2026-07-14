import React, { useEffect, useMemo } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { ColorPalatte, FontSize, FontStyle } from '../../../Themes';
import { ButtonComp, StatusBarComp, Typo } from '../../../Components';
import { Logo, SelectTypeBg } from '../../../Config/ImgConfig';
import { roleList } from '../../../Redux/Action/Auth';

const { width, height } = Dimensions.get('window');

const SelectTypeScreen = ({ route }) => {
  const { phone_number } = route?.params || {};
  const dispatch = useDispatch()
  const navigation = useNavigation();
  const { role } = useSelector(state => state.role);

  useEffect(() => {
    dispatch(roleList())
  }, [])

  const roleData = useMemo(() => {
    return role?.response?.map(item => ({
      id: item.id,
      label: item.label,
      key: item?.role
    }));
  }, [role]);


  const handleSignup = (type) => {
    navigation.navigate('RegisterScreen', {
      phone_number: phone_number,
      type: type,
    });
  };

  const renderBtn = ({ item }) => {
    return (
      <ButtonComp
        type={item?.key === "Marketer" ? "largeSecondary" : "largePrimary"}
        title={item?.label}
        onPress={() => handleSignup(item)}
      />
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr }}>
      <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
      <View style={{ flex: 1, padding: 20, alignItems: 'center', justifyContent: 'space-evenly' }}>
        <View style={{ width: width * 0.6, height: height * 0.15, alignItems: 'center', justifyContent: 'center' }}>
          <Logo width={width * 0.6} />
        </View>
        <View style={{ gap: 15 }}>
          <Typo
            style={{ textAlign: 'center' }}
            type="h1"
            title="Choose Your Role"
          />
          <Typo
            style={{ textAlign: 'center', fontFamily: FontStyle.fontMedium }}
            title="Continue as a retailer or marketing person to use the app effectively."
          />
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 10 }}>
          <Image source={SelectTypeBg} height={100} width={100} />
        </View>

        <View style={{ width: '100%', flexDirection: 'column', gap: 12 }}>
          <FlatList
            data={roleData}
            renderItem={renderBtn}
            contentContainerStyle={{ gap: 12 }}
          />
          <View style={{ flexDirection: 'row', gap: 4, justifyContent: 'center' }}>
            <Typo type='p' title='Already Have an Account ?' style={{ fontSize: FontSize.fontSize14, color: ColorPalatte.primartTxt }} />
            <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
              <Typo type='p' title='Login' style={{ color: ColorPalatte.primaryClr, fontSize: FontSize.fontSize14, fontFamily: FontStyle.fontSemiBold }} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SelectTypeScreen;
