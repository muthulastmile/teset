import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Language = "fr" | "ko" | "en" | "es";

const initialState = localStorage.getItem("styly-lang")
  ? localStorage.getItem("styly-lang")
  : "en";

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    updateLanguageState: (_state, action: PayloadAction<Language>) => {
      localStorage.setItem("styly-lang", action.payload);
      return action.payload;
    },
  },
});

export const { updateLanguageState } = languageSlice.actions;
export default languageSlice.reducer;
