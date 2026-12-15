import { createSlice } from "@reduxjs/toolkit";

const initialState = { health: [], skin: [], nutrition: [], mind: [] };

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessage(state, action) {
      const { key, msg } = action.payload;
      state[key].push(msg);
    },
    clearChat(state, action) {
      state[action.payload] = [];
    },
  },
});

export const { addMessage, clearChat } = chatSlice.actions;
export default chatSlice.reducer;