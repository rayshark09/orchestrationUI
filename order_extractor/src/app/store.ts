
import { configureStore } from "@reduxjs/toolkit";

import conversationReducer from "../features/conversations/conversationSlice" // à retirer

/**
 * Configuration du store Redux.
 */
export const store = configureStore({
  reducer: {
    conversations:conversationReducer, // à retirer
  },
});

/**
 * Type représentant l'état global du store.
 */
export type RootState = ReturnType<typeof store.getState>;

/**
 * Type représentant les dispatch disponibles dans l'application.
 */
export type AppDispatch = typeof store.dispatch;