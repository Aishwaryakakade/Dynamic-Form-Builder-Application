import { createAction, props } from '@ngrx/store';

export const login = createAction(
  '[Auth] Login',
  props<{ role: 'admin' | 'user' }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ role: 'admin' | 'user' }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);


export const logout = createAction(
  '[Auth] Logout'
);