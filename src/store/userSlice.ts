import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: number | null;
  username: string | null;
  email: string | null;
  profile_pic: 'string' | null; // URL
  background_pic: 'string' | null; // URL
  occupation: string;
  credits: number | null;
  plan: string | null;
  next_billdate: string | null;
  status: string | null;
  paidbefore: boolean | null;
}

const initialState: User = {
  id: null,
  username: null,
  email: null,
  profile_pic: null, // URL
  background_pic: null, // URL
  occupation: '',
  credits: null,
  plan: null,
  next_billdate: null,
  status: null,
  paidbefore: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUserState(state, action: PayloadAction<Partial<User>>) {
      return { ...state, ...action.payload };
    },
  },
});

export const { updateUserState } = userSlice.actions;
export default userSlice.reducer;
