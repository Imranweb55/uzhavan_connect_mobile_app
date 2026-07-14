import { createSlice } from "@reduxjs/toolkit";
import { roleList } from "../Action/Auth";

const roleSlice = createSlice({
    name: 'role',
    initialState: {
        role: [],
        roleLoading: false,
        roleError: null,
    },
    reducers: {
        clearroleError: (state) => {
            state.roleError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(roleList.pending, (state) => {
                state.roleLoading = true;
                state.roleError = null;
            })
            .addCase(roleList.fulfilled, (state, action) => {                
                state.roleLoading = false;
                state.role = action.payload?.data;
            })
            .addCase(roleList.rejected, (state, action) => {
                state.roleLoading = false;
                state.roleError = action?.payload?.message || 'Something went wrong';
            });
    },
});

export const { clearroleError } = roleSlice.actions;
export default roleSlice.reducer;
