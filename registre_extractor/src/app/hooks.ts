
import { useDispatch, useSelector, useStore } from "react-redux";
import { store } from "./store"
import type { AppDispatch, RootState } from "./store";

/**
 * Hook permettant d'accéder au dispatch Redux avec son typage.
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * Hook permettant de sélectionner des données du store avec leur typage.
 */
export const useAppSelector = useSelector.withTypes<RootState>();

/**
 * Hook permettant d'accéder au store Redux avec son typage.
 */
export const useAppStore = useStore.withTypes<typeof store>();
