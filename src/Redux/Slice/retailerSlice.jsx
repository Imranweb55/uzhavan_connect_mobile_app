import { createSlice } from "@reduxjs/toolkit";
import { retailerList } from "../Action/Auth";

const retailerSlice = createSlice({
    name: 'retailer',
    initialState: {
        retailer: [],
        retailerLoading: false,
        retailerError: null,
    },
    reducers: {
        clearretailerError: (state) => {
            state.retailerError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(retailerList.pending, (state) => {
                state.retailerLoading = true;
                state.retailerError = null;
            })
            .addCase(retailerList.fulfilled, (state, action) => {
                state.retailerLoading = false;
                state.retailer = action.payload?.data;
            })
            .addCase(retailerList.rejected, (state, action) => {
                state.retailerLoading = false;
                state.retailerError = action?.payload?.message || 'Something went wrong';
            });
    },
});

export const { clearretailerError } = retailerSlice.actions;
export default retailerSlice.reducer;
