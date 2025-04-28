import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface GeneratedImage {
  image: string[];
  credit: number | null;
  output_type: string;
  output_image_ids: string[];
  isGenerated?: boolean
}

const initialState: GeneratedImage = {
  image: [],
  credit: null,
  output_type: '',
  output_image_ids: [],
  isGenerated: false
};

const generatedImageSlice = createSlice({
  name: 'generatedImage',
  initialState,
  reducers: {
    updateGeneratedImage(
      state,
      action: PayloadAction<Partial<GeneratedImage>>
    ) {
      return { ...state, isGenerated: true, ...action.payload };
    },
  },
});

export const { updateGeneratedImage } = generatedImageSlice.actions;
export default generatedImageSlice.reducer;
