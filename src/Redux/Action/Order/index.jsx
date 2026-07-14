import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { VITE_API_URL } from "@env"

export const orderList = createAsyncThunk(
    "getfresh/order/list",
    async (dataObject, { rejectWithValue }) => {
        const token = await AsyncStorage.getItem('token');
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `${token}`,
                'Cache-Control': 'no-store'
            }
        }

        try {
            const response = await axios.get(`${VITE_API_URL}/order?start=${dataObject?.start}&limit=${dataObject?.limit}`, config);
            return response;
        } catch (error) {
            if (error?.response && error?.response?.data) {
                return rejectWithValue(error?.response?.data);
            } else {
                return rejectWithValue({
                    message: error,
                });
            }
        }
    }
);

export const orderDetails = createAsyncThunk(
    "getfresh/order/details",
    async (dataObject, { rejectWithValue }) => {
        const token = await AsyncStorage.getItem('token');
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `${token}`,
                'Cache-Control': 'no-store'
            }
        }

        try {
            // console.log(response, 'response', `${VITE_API_URL}/order/${dataObject?.id}`,token);
            const response = await axios.get(`${VITE_API_URL}/order/${dataObject?.id}`, config);

            return response;
        } catch (error) {

            if (error?.response && error?.response?.data) {
                return rejectWithValue(error?.response?.data);
            } else {
                return rejectWithValue({
                    message: error,
                });
            }
        }
    }
);

export const placeOrder = createAsyncThunk(
    "getfresh/order/place",
    async (dataObject, { rejectWithValue }) => {
        const token = await AsyncStorage.getItem('token');
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `${token}`,
                'Cache-Control': 'no-store'
            }
        }

        try {
            const response = await axios.post(`${VITE_API_URL}/order`, dataObject, config);
            return response;
        } catch (error) {
            if (error?.response && error?.response?.data) {
                return rejectWithValue(error?.response?.data);
            } else {
                return rejectWithValue({
                    message: error,
                });
            }
        }
    }
);

export const downloadInvoice = createAsyncThunk(
    "getfresh/order/downloadInvoice",
    async (dataObject, { rejectWithValue }) => {
        const token = await AsyncStorage.getItem('token');
        const config = {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': `${token}`,
                'Cache-Control': 'no-store'
            }
        }

        try {
            const response = await axios.post(`${VITE_API_URL}/order/printDoc`, dataObject, config);
            return response;
        } catch (error) {
            if (error?.response && error?.response?.data) {
                return rejectWithValue(error?.response?.data);
            } else {
                return rejectWithValue({
                    message: error,
                });
            }
        }
    }
);

// add a thunk for driver tracking feature 

export const fetchDriverLocation = createAsyncThunk(
    "getfresh/order/driverLocation",
    async (dataObject, { rejectWithValue }) => {
        const token = await AsyncStorage.getItem('token');
        const config = {
            headers: {
                'Authorization': `${token}`,
                'Cache-Control': 'no-store'
            }
        };
        try {
            // Backend should return: { lat: 12.345, lng: 78.456, driverName: "Raju" }
            const response = await axios.get(`${VITE_API_URL}/order/${dataObject?.orderId}/driver-location`, config);
            return response;
        } catch (error) {
            if (error?.response?.data) return rejectWithValue(error.response.data);
            return rejectWithValue({ message: error });
        }
    }
);