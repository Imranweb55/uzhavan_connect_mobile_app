import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ActivityIndicator, Dimensions, FlatList, StyleSheet, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ButtonComp, OrderCard, SecondaryHeader, StatusBarComp, TextInput, Typo } from '../../Components';
import { ColorPalatte, FontSize, FontStyle } from '../../Themes';
import { NoOrder, NoOrdersFound } from '../../Config/ImgConfig';
import { orderList } from '../../Redux/Action/Order';
import { ListLoader } from '../../Loader';

const { width } = Dimensions.get('screen');
const LIMIT = 10;

const OrderDeatils = ({ route }) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { order, orderLoading } = useSelector(state => state.order);
  const { is_from, newOrder } = route?.params || {};

  const [pagination, setPagination] = useState({ start: 0, limit: LIMIT });
  const [pageData, setPageData] = useState({
    orderListData: [],
    canLoadMore: true,
    isInitialLoad: true,
    paginationLoad: false,
    searchData: '',
  });

  const fetchOrders = useCallback((paginationParams) => {
    dispatch(orderList({ start: paginationParams.start, limit: paginationParams.limit }));
  }, [dispatch]);

  // Reset and fetch initial orders on screen focus
  useFocusEffect(
    useCallback(() => {
      const initialPagination = { start: 0, limit: LIMIT };
      setPagination(initialPagination);
      setPageData({
        orderListData: [],
        canLoadMore: true,
        isInitialLoad: true,
        paginationLoad: false,
        searchData: '',
      });
      fetchOrders(initialPagination);
    }, [fetchOrders])
  );

  // Update orders when API responds
  useEffect(() => {
    const data = order?.response?.documentData ?? [];
    setPageData(prev => ({
      ...prev,
      orderListData: prev.paginationLoad ? [...prev.orderListData, ...data] : data,
      isInitialLoad: false,
      paginationLoad: false,
      canLoadMore: data.length >= pagination.limit,
    }));
  }, [order, pagination.limit]);

  // Prepend new order if exists
  useEffect(() => {
    if (newOrder) {
      setPageData(prev => ({
        ...prev,
        orderListData: [newOrder, ...prev.orderListData],
      }));
    }
  }, [newOrder]);

  // Handle back navigation from checkout
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      const action = e.data?.action;
      if (action?.type === 'RESET' || action?.payload?.routes?.some(r => r.name === 'LoginScreen')) return;
      if (is_from === 'checkout') {
        e.preventDefault();
        navigation.navigate('BottomTab', { screen: 'Home' });
      }
    });
    return unsubscribe;
  }, [navigation, is_from]);

  // Memoized filtered orders for search
  const orderData = useMemo(() => {
    if (!pageData.searchData?.trim()) return pageData.orderListData;
    const searchLower = pageData.searchData.toLowerCase();
    return pageData.orderListData.filter(item =>
      item.productDetail?.some(prod => prod?.toLowerCase().includes(searchLower))
    );
  }, [pageData.orderListData, pageData.searchData]);

  // Render order card
  const renderItem = useCallback(({ item }) => {
    const deliveryStatus = { order_status: item?.order_status, outofDelivery: item?.outofDelivery };
    return (
      <OrderCard
        data={item}
        onOrderPress={() => navigation.navigate('OrderDetailScreen', { id: item?.id, deliveryStatus })}
      />
    );
  }, [navigation]);

  // Load more orders for pagination
  const handleLoadMore = useCallback(() => {
    if (!pageData.canLoadMore || pageData.paginationLoad) return;

    const nextPagination = { start: pagination.start + pagination.limit, limit: pagination.limit };
    setPagination(nextPagination);
    setPageData(prev => ({ ...prev, paginationLoad: true, canLoadMore: false }));
    fetchOrders(nextPagination);
  }, [fetchOrders, pageData.canLoadMore, pageData.paginationLoad, pagination]);

  // Empty states
  const renderNoOrder = () => (
    <View style={styles.emptyContainer}>
      <NoOrder />
      <View style={styles.emptyTextWrapper}>
        <Typo style={styles.emptyTitle} title="Your order history is empty." />
        <Typo style={styles.emptySubtitle} title="Check back after your first purchase!" />
      </View>
      <View style={{ width: width * 0.4 }}>
        <ButtonComp
          type="mediumPrimary"
          title="Back to Home"
          onPress={() => navigation.navigate('BottomTab', { screen: 'Home' })}
        />
      </View>
    </View>
  );

  const renderNoOrdersFound = () => (
    <View style={styles.emptyContainer}>
      <NoOrdersFound />
      <View style={styles.emptyTextWrapper}>
        <Typo style={styles.emptyTitle} title="Oops! Couldn’t Find That Order" />
        <Typo style={[styles.emptySubtitle, { textAlign: 'center' }]} title="Looks like there’s no matching product in your past orders." />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr }}>
      <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
      <View style={{ flex: 1, padding: 20, gap: 12 }}>
        <SecondaryHeader isBack screenName="Orders" onPressBack={() => navigation.goBack()} />

        <TextInput
          placeholder="Search"
          type="search"
          value={pageData.searchData}
          onChangeText={text => setPageData(prev => ({ ...prev, searchData: text }))}
        />

        {orderLoading && pageData.isInitialLoad ? (
          <ListLoader />
        ) : orderData.length > 0 ? (
          <FlatList
            data={orderData}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 16 }}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            onMomentumScrollBegin={() => setPageData(prev => ({ ...prev, canLoadMore: true }))}
            ListFooterComponent={
              pageData.paginationLoad ? (
                <View style={{ alignItems: 'center', paddingVertical: 20, gap: 10 }}>
                  <Typo style={{ fontSize: FontSize.fontSize12, color: ColorPalatte.grey_400 }} title="Loading..." />
                  <ActivityIndicator color={ColorPalatte.grey_400} />
                </View>
              ) : null
            }
          />
        ) : pageData?.searchData?.trim() ? (
          renderNoOrdersFound()
        ) : (
          renderNoOrder()
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  emptyTextWrapper: {
    alignItems: 'center',
    gap: 5,
  },
  emptyTitle: {
    fontSize: FontSize.fontSize16,
    fontFamily: FontStyle.fontMedium,
  },
  emptySubtitle: {
    fontSize: FontSize.fontSize14,
    fontFamily: FontStyle.fontMedium,
    color: ColorPalatte.grey_400,
  },
});

export default OrderDeatils;
