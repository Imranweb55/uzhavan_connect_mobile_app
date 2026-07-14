import { configureStore } from '@reduxjs/toolkit';
import productReducer from '../Slice/productSlice';
import profileReducer from '../Slice/profileSlice';
import CartReducer from '../Slice/cartSlice';
import OrderReducer from '../Slice/orderSlice';
import NotificationReducer from '../Slice/notificationSlice';
import CategoryReducer from '../Slice/categorySlice';
import RoleReducer from '../Slice/roleSlice';
import MarketingReducer from '../Slice/marketingSlice';
import RetailerReducer from '../Slice/retailerSlice';

export const store = configureStore({
  reducer: {
    product: productReducer, //product list
    profile: profileReducer, //user profile
    cart: CartReducer, //cart list
    order: OrderReducer, //order list
    notification: NotificationReducer, //notification list
    category: CategoryReducer, //category list
    role: RoleReducer, // roles
    marketing: MarketingReducer, //marketing person
    retailer: RetailerReducer, //retailer person
  },
});
