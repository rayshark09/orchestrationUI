import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "../../app/store";



/**
 * Sélectionne l'ensemble des conversation.
 */
export const selectAllConversations = (state: RootState) => {
    return state.conversations.conversations;
}

/**
 * recupere l'id de la convesation active.
 */
export const selectSelectedConvId = (state: RootState) => {
    return state.conversations.selectedConvId;
}

/**
 * recuperer la convesation active
 */
export const selectSelectedConv = createSelector(
    [selectAllConversations, selectSelectedConvId],
    (conversations, convId) => {
        if (!convId) return
        return conversations.find((conv) => conv.id === convId)
    }
)

/**
 * recuperer les maessages de la convesation active
 */
export const selectSelectedConvMessages = createSelector(
    [selectSelectedConv],
    (conv) => conv?.messages ?? []
)

/**
 * recuperer le ground truth de la conversation active
 */
export const selectSelectedConvTruth = createSelector(
    [selectSelectedConv],
    (conv) => conv?.ground_truth ?? null
)

/**
 * recuperer l'order de la conversation active
 */
export const selectSelectedConvOrder = createSelector(
    [selectSelectedConv],
    (conv) => conv?.order ?? null
)

/**
 * recuperer le warning de la conversation active
 */
export const selectSelectedConvOrderWarning = createSelector(
    [selectSelectedConv],
    (conv) => conv?.order_warning ?? null
)
/**
 * recuperer l'etat extrait ou pas de la conversation active
 */
export const selectSelectedConvIsExtracted = createSelector(
    [selectSelectedConv],
    (conv) => conv?.is_extracted ?? null
)/**
 * recuperer la notification pour la converasation active
 */
export const selectSelectedConvNotification = createSelector(
    [selectSelectedConv],
    (conv) => conv?.notification ?? null
)
