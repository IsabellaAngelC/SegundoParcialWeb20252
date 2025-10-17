import { configureStore } from "@reduxjs/toolkit";
import { commentApi } from "../services/commentsFetch";

export const store = configureStore({
    reducer: {
        [commentApi.reducerPath]: commentApi.reducer,
    },
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware().concat(commentApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;