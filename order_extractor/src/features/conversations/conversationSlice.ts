
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ConversationSate } from "./conversationTypes";

/**
 * État initial du slice des fichiers.
 */
const initialState: ConversationSate = {
  conversations: [],
  selectedConvId: null,
};

const conversationSlice = createSlice({
  name: "conversations",
  initialState,
  reducers: {
    selecConversation: (state, action: PayloadAction<string>) =>{
      const convId = action.payload;
      const isConvExist = state.conversations.some((conv) => conv.id === convId)
      if (convId === null || isConvExist) {
        state.selectedConvId = convId;
      }

    }
  },
});

export const {

} = conversationSlice.actions;

export default conversationSlice.reducer;
