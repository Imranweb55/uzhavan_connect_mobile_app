import { createSlice } from "@reduxjs/toolkit";
import { marketingList } from "../Action/Auth";

const marketingSlice = createSlice({
    name: 'marketing',
    initialState: {
        marketing: [],
        marketingLoading: false,
        marketingError: null,
    },
    reducers: {
        clearmarketingError: (state) => {
            state.marketingError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(marketingList.pending, (state) => {
                state.marketingLoading = true;
                state.marketingError = null;
            })
            .addCase(marketingList.fulfilled, (state, action) => {
                state.marketingLoading = false;
                state.marketing = action.payload?.data;
            })
            .addCase(marketingList.rejected, (state, action) => {
                state.marketingLoading = false;
                state.marketingError = action?.payload?.message || 'Something went wrong';
            });
    },
});

export const { clearmarketingError } = marketingSlice.actions;
export default marketingSlice.reducer;
