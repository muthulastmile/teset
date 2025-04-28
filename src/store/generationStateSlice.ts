import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ImageFile = File | string;

export type GenerationType =
  | "text2image"
  | "redecoration"
  | "staging"
  | "sketch"
  | "wall-staging"
  | "furniture-staging"
  | "floor-ai"
  | "product-staging"
  | "moodboard-transfer";
export type RoomType =
  | "living_room"
  | "kitchen"
  | "bedroom"
  | "kids_room"
  | "dining_room"
  | "home_office"
  | "game_room"
  | "bath_room";

export type ImageOrPrompt = "image_staging" | "prompt_staging";
export type RetouchModeType = "remove_object" | "replace_object";

export type GenerationStyle =
  | "scandinavian"
  | "christmas"
  | "japandi"
  | "eclectic"
  | "minimalist"
  | "futuristic"
  | "boheimian"
  | "parisian"
  | "random"
  | "industrial-chic"
  | "zen"
  | "oasis";

export interface GenerationState {
  template: GenerationType | string;
  beforeImage: ImageFile | null;
  photo: ImageFile | null;
  textToDesignInput: string;
  render: number;
  sliderValue: number;
  color: string;
  style: string;
  furnitureStyle: string;
  roomType: RoomType;
  image_or_prompt: ImageOrPrompt;
  input_text: string;
  input_interior: ImageFile | null;
  input_product: ImageFile | null;
  input_retouch: ImageFile | null;
}

const initialState: GenerationState = {
  template: "text2image",
  beforeImage: null,
  photo: null,
  textToDesignInput: "",
  render: 1,
  sliderValue: 50,
  color: "warm_colors",
  style: "scandinavian",
  furnitureStyle: "Color Burst",
  roomType: "living_room",
  image_or_prompt: "image_staging",
  input_text: "",
  input_interior: null,
  input_product: null,
  input_retouch: null,
};

const generationStateSlice = createSlice({
  name: "generationState",
  initialState,
  reducers: {
    updateState(state, action: PayloadAction<Partial<GenerationState>>) {
      return { ...state, ...action.payload };
    },
  },
});

export const { updateState } = generationStateSlice.actions;
export default generationStateSlice.reducer;
