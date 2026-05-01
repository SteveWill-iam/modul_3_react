import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserInfo } from "../types";

export type AuthState = {
    userInfo?: UserInfo;
}

const initialState: AuthState = {
    userInfo: undefined
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        // Reducer untuk menyimpan data user setelah login
        setUserInfo: (state, action: PayloadAction<UserInfo | undefined>) => {
            state.userInfo = action.payload;
        },
    }
})

export const authActions = authSlice.actions; 
export const authReducer = authSlice.reducer;