import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loggedIn: false,
    user: null,
    accessToken: null,
    refreshToken: null,
}

const authReducer = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAccessToken: (state, action) => {
            state.accessToken = action.payload;
        },
        setRefreshToken: (state, action) => {
            state.refreshToken = action.payload;
        },
        setUser: (state, action) => {
            const { user, accessToken, refreshToken } = action.payload;
            state.loggedIn = true;
            state.user = user;
            state.accessToken = accessToken;
            state.refreshToken = refreshToken;
        },
        resetUser: (state) => {
            state.loggedIn = false;
            state.user = null;
            state.accessToken = null;
            state.refreshToken = null;
        },
    },
});

export const { resetUser, setAccessToken, setUser, setRefreshToken } = authReducer.actions;
export const getAccessToken = (state) => state.auth.accessToken;
export const getRefreshToken = (state) => state.auth.refreshToken;

export default authReducer.reducer