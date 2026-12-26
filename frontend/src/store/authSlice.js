import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  getCurrentUser,
  loginRequest,
  logoutRequest,
  signupRequest,
  updateProfileRequest,
} from '../services/authApi.js'

function getErrorMessage(error) {
  return error instanceof Error
    ? error.message
    : 'The request could not be completed.'
}

export const signupUser = createAsyncThunk(
  'auth/signup',
  async (payload, { rejectWithValue }) => {
    try {
      return await signupRequest(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
)

export const loginUser = createAsyncThunk(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      return await loginRequest(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
)

export const restoreSession = createAsyncThunk(
  'auth/restoreSession',
  async (_, { rejectWithValue }) => {
    try {
      return await getCurrentUser()
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
  {
    condition: (_, { getState }) =>
      getState().auth.sessionStatus === 'idle',
  },
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await logoutRequest()
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
)

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (payload, { rejectWithValue }) => {
    try {
      return await updateProfileRequest(payload)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
)

const initialState = {
  user: null,
  signupEmail: '',
  signupStatus: 'idle',
  signupError: null,
  loginStatus: 'idle',
  loginError: null,
  sessionStatus: 'idle',
  sessionError: null,
  logoutStatus: 'idle',
  logoutError: null,
  profileStatus: 'idle',
  profileError: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload
    },
    clearLoginError(state) {
      state.loginError = null
    },
    clearSignupEmail(state) {
      state.signupEmail = ''
      state.signupStatus = 'idle'
      state.signupError = null
    },
    clearSignupError(state) {
      state.signupError = null
    },
    clearProfileError(state) {
      state.profileError = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupUser.pending, (state) => {
        state.signupStatus = 'loading'
        state.signupError = null
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.signupStatus = 'succeeded'
        state.signupEmail = action.payload.email
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.signupStatus = 'failed'
        state.signupError = action.payload || action.error.message
      })
      .addCase(loginUser.pending, (state) => {
        state.loginStatus = 'loading'
        state.loginError = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loginStatus = 'succeeded'
        state.loginError = null
        state.user = action.payload
        state.sessionStatus = 'ready'
        state.sessionError = null
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loginStatus = 'failed'
        state.loginError = action.payload || action.error.message
      })
      .addCase(restoreSession.pending, (state) => {
        state.sessionStatus = 'loading'
        state.sessionError = null
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.sessionStatus = 'ready'
        state.user = action.payload
      })
      .addCase(restoreSession.rejected, (state, action) => {
        state.sessionStatus = 'failed'
        state.sessionError = action.payload || action.error.message
      })
      .addCase(logoutUser.pending, (state) => {
        state.logoutStatus = 'loading'
        state.logoutError = null
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.signupEmail = ''
        state.signupStatus = 'idle'
        state.signupError = null
        state.loginStatus = 'idle'
        state.loginError = null
        state.sessionStatus = 'ready'
        state.sessionError = null
        state.logoutStatus = 'idle'
        state.profileStatus = 'idle'
        state.profileError = null
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.logoutStatus = 'failed'
        state.logoutError = action.payload || action.error.message
      })
      .addCase(updateProfile.pending, (state) => {
        state.profileStatus = 'loading'
        state.profileError = null
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profileStatus = 'succeeded'
        state.profileError = null
        state.user = action.payload
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.profileStatus = 'failed'
        state.profileError = action.payload || action.error.message
      })
  },
})

export const {
  clearLoginError,
  clearProfileError,
  clearSignupEmail,
  clearSignupError,
  setUser,
} = authSlice.actions

export default authSlice.reducer
