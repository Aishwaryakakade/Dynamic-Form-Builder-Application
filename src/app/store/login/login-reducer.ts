import { createReducer, on } from "@ngrx/store";
import { login, loginFailure, loginSuccess, logout } from "./login-action";

export interface AuthState {
  user: { role: 'admin' | 'user' | null } | null;
  loggedIn: boolean;
  error: string | null;
}

export const initialState: AuthState = {
  user: null,
  loggedIn: false,
  error: null,
};


export const authReducer = createReducer(
  initialState,
  on(login, (state) => ({
    ...state,
    loggedIn: true,
    error: null,
  })),
  on(loginSuccess, (state, { role }) => ({
    ...state,
    user: { role },
    loggedIn: true,
    error: null,
  })),
  on(loginFailure, (state, { error }) => ({
    ...state,
    loggedIn: false,
    error,
  })),
  on(logout, () => initialState)
);