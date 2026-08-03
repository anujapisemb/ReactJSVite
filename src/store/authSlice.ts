import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { secureLocalStorage } from '@/utils/secureStorage';
import { login, LoginError, type LoginRequest } from '@/api/authApi';

export const INIT_LOGIN_CALLED_KEY = 'initLoginCalled';

interface AuthCredentials {
  email: string;
  password: string;
}

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

type AuthStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

interface AuthState {
  isAuthenticated: boolean;
  credentials: AuthCredentials | null;
  tokens: AuthTokens | null;
  status: AuthStatus;
  error: string | null;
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
  tokens: null,
  status: 'idle',
  error: null,
};

export const loginUser = createAsyncThunk<
  { credentials: AuthCredentials; tokens: AuthTokens },
  LoginRequest,
  { rejectValue: string }
>('auth/loginUser', async (credentials, { rejectWithValue }) => {
  try {
    const { access_token, refresh_token } = await login(credentials);
    return {
      credentials,
      tokens: { accessToken: access_token, refreshToken: refresh_token },
    };
  } catch (error) {
    const message =
      error instanceof LoginError
        ? error.message
        : 'Something went wrong. Please try again.';
    return rejectWithValue(message);
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signOut: (state) => {
      state.isAuthenticated = false;
      state.credentials = null;
      state.tokens = null;
      state.status = 'idle';
      state.error = null;
      writeInitLoginCalled(false);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.isAuthenticated = true;
        state.credentials = action.payload.credentials;
        state.tokens = action.payload.tokens;
        state.error = null;
        writeInitLoginCalled(true);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.isAuthenticated = false;
        state.credentials = null;
        state.tokens = null;
        state.error =
          action.payload ?? 'Something went wrong. Please try again.';
        writeInitLoginCalled(false);
      });
  },
});

export const { signOut } = authSlice.actions;
export default authSlice.reducer;
