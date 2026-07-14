import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { Dimensions, Image, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LoginPng, Logo } from '../../../Config/ImgConfig';
import { ButtonComp, Typo, StatusBarComp } from '../../../Components';
import { ColorPalatte, FontStyle } from '../../../Themes';
import useDoubleBackExit from '../../../Hooks/useDoubleBackExit';

const { width, height } = Dimensions.get('window');

const ConnectScreen = () => {
  const navigation = useNavigation();
  useDoubleBackExit();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
      <View style={styles.bodyWrapper}>
        <View style={{ width: width * 0.6, height: height * 0.15, alignItems: 'center', justifyContent: 'center' }}>
          <Logo width={width * 0.6} height={height * 0.15} />
        </View>
        <View style={{ gap: 15 }}>
          <Typo
            style={{ textAlign: 'center' }}
            type="h1"
            title="Fresh Supply Chain Simplified for You "
          />
          <Typo
            style={{ textAlign: 'center', fontFamily: FontStyle.fontMedium }}
            title="View fresh produce, check quantities, and make quick, easy payments instantly."
          />
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 10 }}>
          <Image source={LoginPng} height={100} width={100} />
        </View>

        <ButtonComp
          style={{ marginBottom: 20 }}
          type="largePrimary"
          title="Connect With Phone Number"
          onPress={() => navigation.navigate('LoginScreen')}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorPalatte.whiteClr,
  },
  bodyWrapper: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
});

export default ConnectScreen;
