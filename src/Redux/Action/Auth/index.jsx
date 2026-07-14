import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { VITE_API_URL } from "@env"

export const authLogin = createAsyncThunk(
    "getfresh/login",
    async (dataObject, { rejectWithValue }) => {

        const config = {
            headers: {
                'Content-Type': 'application/json',
            }
        }

        try {
            const response = await axios.post(`${VITE_API_URL}/auth/login`, dataObject, config);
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

export const authSignup = createAsyncThunk(
    "getfresh/signup",
    async (dataObject, { rejectWithValue }) => {

        const config = {
            headers: {
                'Content-Type': 'application/json',
            }
        }

        try {
            const response = await axios.post(`${VITE_API_URL}/auth/register`, dataObject, config);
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

export const authOtpVerify = createAsyncThunk(
    "getfresh/otp-verify",
    async (dataObject, { rejectWithValue }) => {

        const config = {
            headers: {
                'Content-Type': 'application/json',
            }
        }

        try {
            const response = await axios.post(`${VITE_API_URL}/auth/verify-otp`, dataObject, config);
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

export const authLogout = () => async (dispatch) => {
    try {
        await AsyncStorage.clear();
        dispatch({ type: 'LOGOUT_SUCCESS' });
        return Promise.resolve();
    } catch (error) {
        console.error('Logout Error:', error);
        return Promise.reject(error);
    }
};

export const roleList = createAsyncThunk(
    "getfresh/roles",
    async (_, { rejectWithValue }) => {

        const config = {
            headers: {
                'Content-Type': 'application/json',
            }
        }

        try {
            const response = await axios.get(`${VITE_API_URL}/auth/role/list`, config);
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

export const marketingList = createAsyncThunk(
    "getfresh/marketing",
    async (data, { rejectWithValue }) => {

        const config = {
            headers: {
                'Content-Type': 'application/json',
            }
        }

        try {
            const response = await axios.get(`${VITE_API_URL}/auth/marketing/list?search=${data}`, config);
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

export const retailerList = createAsyncThunk(
    "getfresh/retailer",
    async (data, { rejectWithValue }) => {
        const token = await AsyncStorage.getItem('token');

        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `${token}`,
            }
        }

        try {
            const response = await axios.get(`${VITE_API_URL}/auth/my-retailer/list?search=${data}`, config);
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