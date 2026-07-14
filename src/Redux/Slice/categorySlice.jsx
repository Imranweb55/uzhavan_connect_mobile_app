import { createSlice } from "@reduxjs/toolkit";
import { categoryFilter } from "../Action/Product";

const categorySlice = createSlice({
    name: 'category',
    initialState: {
        category: [],
        categoryLoading: false,
        categoryError: null,
    },
    reducers: {
        clearCategoryError: (state) => {
            state.categoryError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(categoryFilter.pending, (state) => {
                state.categoryLoading = true;
                state.categoryError = null;
            })
            .addCase(categoryFilter.fulfilled, (state, action) => {
                state.categoryLoading = false;
                state.category = action.payload?.data || [];
            })
            .addCase(categoryFilter.rejected, (state, action) => {
                state.categoryLoading = false;
                state.categoryError = action?.payload?.message || 'Something went wrong';
            });
    },
});

export const { clearCategoryError } = categorySlice.actions;
export default categorySlice.reducer;
