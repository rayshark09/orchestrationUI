
import { configureStore } from "@reduxjs/toolkit";

import filesReducer from "../features/files/filesSlices"

/**
 * Configuration du store Redux.
 */
export const store = configureStore({
  reducer: {
    files: filesReducer,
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
