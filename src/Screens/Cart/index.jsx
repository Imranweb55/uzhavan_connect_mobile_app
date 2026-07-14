import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Dimensions, FlatList, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { BottomCard, BottomSheet, ButtonComp, ProductCard, RetailerCard, SecondaryHeader, StatusBarComp, Typo } from '../../Components';
import { ColorPalatte, FontSize, FontStyle } from '../../Themes';
import { cartDelete } from '../../Redux/Action/Cart';
import { NoCart, UserIcon } from '../../Config/ImgConfig';
import { getCartProducts, storeCartProducts } from '../../Hooks/useStoreBulkData';
import { addCart } from '../../Redux/Action/Product';
import { showToast } from '../../Utils/Helper/toastHelper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { retailerList } from '../../Redux/Action/Auth';
import useUserData from '../../Hooks/useFetchUser';

const { height, width } = Dimensions.get('screen');

const CartScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { retailer } = useSelector(state => state.retailer);
  const { user } = useUserData();
  const selectRetailerBottomSheetRef = useRef(null)
  const delCartBottomSheetRef = useRef(null)
  const [cartData, setCartData] = useState({
    cart: [],
    infoState: {
      delItem: [],
    },
    availableRetailer: [],
    retailerSearch: '',
    refreshing: false
  });

  useFocusEffect(
    useCallback(() => {
      const loadProducts = async () => {
        const products = await getCartProducts();
        setCartData(prev => ({
          ...prev,
          cart: products || [],
        }));
      };
      loadProducts();
    }, []),
  );

  useEffect(() => {
    dispatch(retailerList(cartData?.retailerSearch))
  }, [])

  const mappedCart = useMemo(() => {
    return cartData?.cart.map(item => ({
      ...item,
      product_id: item?.id,
      quantity: item?.quantity,
    }));
  }, [cartData.cart]);

  const mappedRetailer = useMemo(() => {
    return retailer?.response?.map(item => ({
      id: item?.retailer?._id,
      shopName: item?.retailer?.shop_name,
      name: item?.retailer?.name,
      address: `${item?.retailer?.address?.line1}, ${item?.retailer?.address?.line2}, ${item?.retailer?.address?.city}, ${item?.retailer?.address?.state}, ${item?.retailer?.address?.country} - ${item?.retailer?.address?.zipcode}`
    }));
  }, [retailer]);

  const handleAddCart = () => {
    if (user?.role === 1 && Object.keys(cartData?.availableRetailer)?.length === 0) {
      return showToast('error', 'Please add retailer to continue');
    }

    const items = mappedCart?.map(el => ({
      product_id: el?.product_id,
      quantity: el?.quantity,
      price: el?.price,
      total: el?.price * el?.quantity,
    }));
    
    dispatch(addCart({ cart_add: items })).then(res => {
      if (res?.payload?.status === 200) {
        navigation.navigate("CheckoutScreen", user?.role === 1 ? { retailerDetail: cartData?.availableRetailer, userDetail: user } : { userDetail: user });
      }
    });
  };

  const handleQuantityChange = useCallback(updatedItem => {
    setCartData(prev => {
      const updatedCart = prev.cart.map(item =>
        item?.id === updatedItem?.id ? updatedItem : item,
      );

      storeCartProducts(updatedCart);

      return {
        ...prev,
        cart: updatedCart,
      };
    });
  }, []);

  const handleDelete = useCallback(() => {
    const productIdToDelete = cartData?.infoState?.delItem?.id;

    const updatedCart = cartData?.cart?.filter(
      item => item?.id !== productIdToDelete,
    );

    setCartData(prev => ({
      ...prev,
      cart: updatedCart,
      infoState: { delItem: [] },
    }));
    delCartBottomSheetRef?.current?.close()
    storeCartProducts(updatedCart);
  }, [cartData]);

  const renderItem = useCallback(
    ({ item }) => (
      <ProductCard
        data={item}
        isDelete
        tailWidth={170}
        ellipsis={true}
        onDelete={() => {
          setCartData(prev => ({
            ...prev,
            infoState: {
              ...prev.infoState,
              delItem: item,
            },
          }));
          delCartBottomSheetRef?.current?.open()

        }}
        onQuantityChange={handleQuantityChange}
      />
    ),
    [handleQuantityChange, cartData?.refreshing, cartData.cart],
  );

  const renderRetailerCard = ({ item }) => (
    <TouchableOpacity
      style={{ flexDirection: 'column', gap: 2, backgroundColor: item?.id === cartData?.availableRetailer?.id ? ColorPalatte.primaryClr_50 : '', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }}
      onPress={() => {
        setCartData(prev => ({ ...prev, availableRetailer: item }))
        selectRetailerBottomSheetRef?.current?.close()
      }
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <UserIcon color={ColorPalatte.secondaryClr} />
        <Typo
          title={`${item?.shopName} - ${item?.name}`}
          style={{
            fontFamily: FontStyle.fontMedium,
            fontSize: FontSize.fontSize16,
          }}
        />
      </View>
      <Typo
        title={item?.address}
        style={{ color: ColorPalatte.secondaryTxt }}
      />
    </TouchableOpacity>
  );

  const onRefresh = async () => {
    setCartData((prev) => ({ ...prev, refreshing: true }))
    const products = await getCartProducts();
    setCartData(prev => ({ ...prev, cart: products }));
    setCartData((prev) => ({ ...prev, refreshing: false }))
  };

  return (
    <SafeAreaView style={{ backgroundColor: ColorPalatte.whiteClr, padding: 20, flex: 1 }}>
      <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
      <SecondaryHeader isBack onPressBack={() => navigation.goBack()} screenName={'Cart'} />
      <View style={{ paddingVertical: 20, height: '100%' }}>
        {user?.role === 1 && (
          <View style={{ marginBottom: 12 }}>
            <RetailerCard
              retailerData={cartData?.availableRetailer}
              onChangeRetailer={() => selectRetailerBottomSheetRef?.current?.open()}
            />
          </View>
        )}
        {mappedCart?.length > 0 ? (
          <FlatList
            data={mappedCart}
            keyExtractor={item => item?.product_id?.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingVertical: 12,
              paddingBottom: height * 0.15,
              gap: 12
            }}
            refreshing={cartData?.refreshing}
            onRefresh={onRefresh}
          />
        ) : (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
            <NoCart />
            <View style={{ alignItems: 'center', gap: 5 }}>
              <Typo style={{ fontSize: FontSize.fontSize16, fontFamily: FontStyle.fontMedium }}
                title={'Oops...Your Cart is Empty'}
              />
              <Typo style={{ fontSize: FontSize.fontSize14, fontFamily: FontStyle.fontMedium, color: ColorPalatte.grey_400 }}
                title={'Looks like you forgot to shop!'}
              />
            </View>
            <View style={{ width: width * 0.4 }}>
              <ButtonComp
                type="mediumPrimary"
                title="Back to Home"
                onPress={() =>
                  navigation.navigate('BottomTab', { screen: 'Home' })
                }
              />
            </View>
          </View>
        )}
      </View>
      {mappedCart?.length > 0 && (
        <BottomCard
          items={mappedCart}
          onPress={handleAddCart}
          btnTitle="Checkout"
          isRight={true}
          isFrom={true}
        />
      )}

      <BottomSheet ref={selectRetailerBottomSheetRef} height={mappedRetailer?.lenght > 0 ? height * 0.7 : null}>
        <View style={{ paddingVertical: 16 }}>
          <Typo title={'Select Retailer'} type="h3" />
          {mappedRetailer?.length > 0 ? (
            <FlatList
              data={mappedRetailer}
              renderItem={renderRetailerCard}
              contentContainerStyle={{ gap: 8, paddingVertical: 16, paddingBottom: height * 0.1 }}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <Typo title={'No retailers are assigned. Kindly contact the Admin'} style={{ color: ColorPalatte.secondaryTxt }} type="h6" />
          )}
        </View>
      </BottomSheet>

      <BottomSheet ref={delCartBottomSheetRef}>
        <View style={{ paddingVertical: 24, gap: 24 }}>
          <View sty={{ flexDirection: 'column', gap: 12 }}>
            <Typo type="h3" title="Delete" />
            <Typo
              type="p"
              title={`Are you sure you want to delete ${cartData?.infoState?.delItem?.name} from cart?`}
            />
          </View>
          <View style={{ gap: 14 }}>
            <ButtonComp
              type="largePrimary"
              title="Delete"
              onPress={handleDelete}
            />
            <ButtonComp
              type="largeSecondary"
              title="Cancel"
              onPress={() => delCartBottomSheetRef?.current?.close()}
            />
          </View>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
};

export default CartScreen;
