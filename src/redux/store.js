import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, REHYDRATE, PERSIST } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authSlice from "./slices/authSlice"

const persistConfig = {
    key: 'root',
    storage,
    blacklist: ["auth"]
};

const authPersistConfig = {
    key: 'auth',
    storage,
}

const rootReducer = combineReducers({
    auth: persistReducer(authPersistConfig, authSlice),
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [REHYDRATE, PERSIST]
            },
        }),
})

export const persistedStore = persistStore(store);