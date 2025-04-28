import { configureStore } from "@reduxjs/toolkit";
import generationStateReducer from "./generationStateSlice";
import userReducer from "./userSlice";
import generatedImageReducer from "./generatedImageSlice";
import drawingCanvasReducer from "./drawingCanvasSlice";
import languageReducer from "./languageSlice";

const store = configureStore({
  reducer: {
    generationState: generationStateReducer,
    userState: userReducer,
    languageState: languageReducer,
    generatedImage: generatedImageReducer,
    drawingCanvas: drawingCanvasReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
