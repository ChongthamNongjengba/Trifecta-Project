import { configureStore } from "@reduxjs/toolkit";
import chat from "./chatSlice";
import saved from "./savedSlice";
import tasks from "./tasksSlice";

const KEY = "trifecta-redux";

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: { chat, saved, tasks }, 
  preloadedState: loadState(),
});


store.subscribe(() => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState()));
  } catch {
  }
});