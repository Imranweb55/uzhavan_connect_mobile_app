import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { StyleSheet, FlatList, View, ActivityIndicator, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import { PrimaryHeader, StatusBarComp, ProductCard, TextInput, BottomCard, Typo, CategoryFilter } from '../../Components';
import { ColorPalatte, FontSize, FontStyle } from '../../Themes';
import { categoryFilter, productList } from '../../Redux/Action/Product';
import { showToast } from '../../Utils/Helper/toastHelper';
import { getCartProducts, storeCartProducts } from '../../Hooks/useStoreBulkData';
import { CategoryLoader, ListLoader } from '../../Loader';
import useDoubleBackExit from '../../Hooks/useDoubleBackExit';
import { NoProducts } from '../../Config/ImgConfig';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { height } = Dimensions.get('screen');

const ProductList = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { products, productLoading } = useSelector(state => state.product);
  const { category, categoryLoading } = useSelector(state => state.category);
  useDoubleBackExit();

  const normalizeProduct = useCallback(raw => {
    return {
      ...raw,
      id: String(raw?.id ?? raw?.product_id ?? ''),
      name: raw?.name ?? '',
      unit: raw?.unit ?? '',
      price: Number(raw?.price ?? 0),
      image: raw?.image ?? (Array.isArray(raw?.mult_images) ? raw.mult_images[0] : '') ?? '',
      items_left: Number(raw?.items_left ?? raw?.stock ?? raw?.available_qty ?? raw?.quantity ?? 0
      ),
    };
  }, []);

  const normalizeCartArray = useCallback(arr =>
    (arr || []).map(it => ({
      ...it,
      id: String(it?.id ?? it?.product_id ?? ''),
      quantity: Number(it?.quantity ?? 0),
      price: Number(it?.price ?? 0),
      total: Number(it?.total ?? (Number(it?.price ?? 0) * Number(it?.quantity ?? 0)) ?? 0),
    }))
    , []);

  const [homeData, setHomeData] = useState({
    productListData: [],
    searchData: '',
    isInitialLoad: true,
    isRefreshing: false,
    pagination: { start: 0, limit: 10, search: '', category: 'all' },
  });

  const [cartQuantities, setCartQuantities] = useState({});
  const [selectedItems, setSelectedItems] = useState({});
  const [localCart, setLocalCart] = useState([]);

  const canLoadMore = useMemo(() => {
    if (!products?.response?.document) return true;
    return products?.response?.document?.length >= homeData?.pagination?.limit;
  }, [products?.response?.document, homeData?.pagination?.limit]);

  const mappedProducts = useMemo(() => {
    return (homeData?.productListData || []).map(raw => {
      const item = normalizeProduct(raw);

      const id = String(item?.id);
      return {
        ...item,
        quantity: Number(cartQuantities[id] || 0),
        items_left: item?.items_left ?? 0,
      };
    });
  }, [homeData?.productListData, cartQuantities, normalizeProduct]);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const saved = await AsyncStorage.getItem('@products');
        const parsed = saved ? JSON.parse(saved) : [];
        setLocalCart(parsed?.length || 0);
      } catch (e) {
        console.log("Error reading cart", e);
      }
    };

    loadCart();
  }, [homeData?.productListData]);

  const counts = useMemo(() => ({
    cartCount: localCart,
    notificationCount: products?.notificationCount,
  }), [ products?.notificationCount,homeData?.productListData,localCart]); 

  const mappedCategories = useMemo(() => {
    const allCategory = [{ id: 'all', name: 'All' }];
    const apiCategory = category?.response?.documet?.map(c => ({ id: c?.id, name: c?.name })) || [];
    return [...allCategory, ...apiCategory];
  }, [category]);

  const updateState = useCallback(updates => setHomeData(prev => ({ ...prev, ...updates })), []);

  const updatePagination = useCallback(paginationUpdates =>
    setHomeData(prev => ({ ...prev, pagination: { ...prev.pagination, ...paginationUpdates } }))
    , []);

  const fetchProduct = useCallback(pagination => {
    dispatch(productList({
      start: pagination?.start,
      limit: pagination?.limit,
      category: pagination?.category,
      search: pagination?.search,
    }));
  }, [dispatch]);

  useFocusEffect(useCallback(() => {
    let cancelled = false;
    const init = async () => {
      const initialPagination = { start: 0, limit: 10, category: 'all', search: '' };
      setHomeData(prev => ({ ...prev, isInitialLoad: true, productListData: [], pagination: initialPagination }));
      fetchProduct(initialPagination);
      dispatch(categoryFilter());
    };
    init();
    return () => { cancelled = true; };
  }, [fetchProduct, dispatch]));

  useEffect(() => {
    if (products?.response?.document) {
      const incoming = products?.response?.document.map(normalizeProduct);
      setHomeData(prev => {
        const uniqueItems = Array.from(new Map([...prev.productListData, ...incoming].map(i => [i.id, i])).values());
        return { ...prev, isInitialLoad: false, productListData: uniqueItems };
      });
    }
  }, [products, normalizeProduct]);

  const handleQuantityChange = useCallback(item => {
    const id = String(item?.id);
    const qty = Number(item?.quantity || 0);
    setCartQuantities(prev => ({ ...prev, [id]: qty }));

    setSelectedItems(prev => {
      if (qty > 0) {
        return { ...prev, [id]: { ...normalizeProduct(item), quantity: qty } };
      } else {
        const next = { ...prev }; delete next[id]; return next;
      }
    });
  }, [normalizeProduct]);

  const handleCheckout = useCallback(async () => {
    try {
      const existingCartRaw = await getCartProducts();
      const existingCart = normalizeCartArray(existingCartRaw);

      const cartMap = new Map();
      existingCart?.forEach(item => cartMap?.set(String(item?.id), { ...item }));

      const finalCartItems = Object.values(selectedItems)?.map(it => {
        const id = String(it?.id);
        const qty = Number(it?.quantity || 0);

        return {
          id,
          name: it?.name,
          unit: it?.unit,
          price: it?.price,
          image: it?.image,
          quantity: qty,
          items_left: it?.items_left,
          total: Number(it?.price) * qty,
        };
      });

      finalCartItems?.forEach(newItem => {
        const id = String(newItem?.id);
        if (cartMap.has(id)) {
          const existing = cartMap.get(id);
          const updatedQty = Number(existing?.quantity || 0) + Number(newItem?.quantity || 0);
          cartMap.set(id, {
            ...existing,
            quantity: updatedQty,
            total: Number(existing?.price) * updatedQty
          });
        } else {
          cartMap.set(id, { ...newItem });
        }
      });

      const updatedCart = Array.from(cartMap?.values());

      await storeCartProducts(updatedCart);

      setCartQuantities({});
      setSelectedItems({});
      showToast('success', 'Cart added successfully!');
      navigation.navigate('BottomTab', { screen: 'Cart' });
    } catch (err) {
      console.error('Error updating cart:', err);
    }
  }, [selectedItems, normalizeCartArray, navigation]);

  const renderItem = useCallback(({ item }) => (
    <ProductCard key={item?.id + '_' + item?.quantity} data={item} onQuantityChange={handleQuantityChange} />
  ), [handleQuantityChange]);

  const handleLoadMore = useCallback(() => {
    if (!canLoadMore || productLoading) return;
    const newStart = homeData?.pagination?.start + homeData?.pagination?.limit;
    const updatedPagination = { ...homeData?.pagination, start: newStart };
    updatePagination({ start: newStart });
    fetchProduct(updatedPagination);
  }, [canLoadMore, productLoading, homeData?.pagination, updatePagination, fetchProduct]);

  const handleRefresh = async () => {
    const initial = { ...homeData?.pagination, start: 0 };
    setHomeData(prev => ({ ...prev, pagination: initial, isRefreshing: true, productListData: [] }));
    fetchProduct(initial);
    updateState({ isRefreshing: false });
  };

  const handleCategoryPress = useCallback(item => {
    const updatedPagination = { ...homeData?.pagination, start: 0, category: item?.id };
    setHomeData(prev => ({ ...prev, isInitialLoad: true, productListData: [], pagination: updatedPagination }));
    fetchProduct(updatedPagination);
  }, [homeData.pagination, fetchProduct]);

  const handleSearch = useCallback(text => {
    const updatedPagination = { ...homeData.pagination, start: 0, search: text };
    setHomeData(prev => ({ ...prev, searchData: text, isInitialLoad: true, productListData: [], pagination: updatedPagination }));
    fetchProduct(updatedPagination);
  }, [fetchProduct]);

  const renderCategoryFilter = useMemo(() => (
    <CategoryFilter categories={mappedCategories} onSelect={handleCategoryPress} />
  ), [mappedCategories, handleCategoryPress]);

  const mergedCartItems = useMemo(() => Object.values(selectedItems), [selectedItems]);

  const renderAddCart = useMemo(() => (
    mergedCartItems?.length > 0 && (
      <BottomCard items={mergedCartItems} onPress={handleCheckout} bottom={145} isAlign isFrom />
    )
  ), [mergedCartItems, handleCheckout]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr }}>
      <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
      <PrimaryHeader
        isNotification
        isCart
        cartCount={counts?.cartCount}
        notifyCount={counts?.notificationCount}
        onNotifyPress={() => navigation.navigate('BottomTab', { screen: 'Notification' })}
        onCartPress={() => navigation.navigate('BottomTab', { screen: 'Cart' })}
      />

      <View style={{ height: '100%', paddingHorizontal: 20 }}>
        <TextInput type="search" placeholder="Search" value={homeData.searchData} onChangeText={handleSearch} />
        <View style={{ paddingVertical: 14 }}>
          {categoryLoading ? <CategoryLoader /> : renderCategoryFilter}
        </View>

        {!homeData.isInitialLoad && !productLoading && mappedProducts?.length === 0 && (
          <View style={{ justifyContent: 'center', alignItems: 'center', gap: 20, height: height * 0.6 }}>
            <NoProducts />
            <View style={{ alignItems: 'center', gap: 5 }}>
              <Typo style={{ fontSize: FontSize.fontSize16, fontFamily: FontStyle.fontMedium }} title={"Oops! Couldn't Find The Products"} />
              <Typo style={{ textAlign: 'center', fontSize: FontSize.fontSize14, fontFamily: FontStyle.fontMedium, color: ColorPalatte.grey_400 }}
                title={"Items isn’t currently listed. Explore other fresh options."} />
            </View>
          </View>
        )}

        {productLoading && homeData?.isInitialLoad ? <ListLoader /> : (
          <FlatList
            data={mappedProducts}
            keyExtractor={item => String(item?.id)}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            onEndReachedThreshold={0.5}
            onEndReached={handleLoadMore}
            contentContainerStyle={{ gap: 12, paddingBottom: height * 0.15 }}
            refreshing={homeData.isRefreshing}
            onRefresh={handleRefresh}
            ListFooterComponent={
              !homeData.isInitialLoad && productLoading && (
                <View style={{ alignItems: 'center', paddingVertical: 20, gap: 10 }}>
                  <Typo style={{ fontSize: FontSize.fontSize12, color: ColorPalatte.grey_400 }} title={'Loading...'} />
                  <ActivityIndicator color={ColorPalatte.grey_400} />
                </View>
              )
            }
          />
        )}
      </View>
      {!productLoading && renderAddCart}
    </SafeAreaView>
  );
};

export default ProductList;
