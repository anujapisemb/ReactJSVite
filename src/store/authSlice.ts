import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { secureLocalStorage } from '@/utils/secureStorage';

export const INIT_LOGIN_CALLED_KEY = 'initLoginCalled';

interface AuthCredentials {
  email: string;
  password: string;
}

interface AuthState {
  isAuthenticated: boolean;
  credentials: AuthCredentials | null;
}

function readInitLoginCalled(): boolean {
  return (
    secureLocalStorage.getItemObject<boolean>(INIT_LOGIN_CALLED_KEY) ?? false
  );
}

function writeInitLoginCalled(value: boolean): void {
  secureLocalStorage.setItemObject<boolean>(INIT_LOGIN_CALLED_KEY, value);
}

const initialState: AuthState = {
  isAuthenticated: readInitLoginCalled(),
  credentials: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn: (state, action: PayloadAction<AuthCredentials>) => {
      state.isAuthenticated = true;
      state.credentials = action.payload;
      writeInitLoginCalled(true);
    },
    signInFailure: (state) => {
      state.isAuthenticated = false;
      state.credentials = null;
      writeInitLoginCalled(false);
    },
    signOut: (state) => {
      state.isAuthenticated = false;
      state.credentials = null;
      writeInitLoginCalled(false);
    },
  },
});

export const { signIn, signInFailure, signOut } = authSlice.actions;
export default authSlice.reducer;
