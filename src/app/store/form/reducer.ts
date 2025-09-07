import { createReducer, on } from '@ngrx/store';
import {
  deleteForm,
  deleteFormFailure,
  deleteFormSuccess,
  editForm,
  editFormFailure,
  editFormSuccess,
  submitForm,
  submitFormFailure,
  submitFormSuccess,
} from './actions';

export interface FormState {
  formDataList: any[];
  loading: boolean;
  error: string | null;
}

export const initialState: FormState = {
  formDataList: [],
  loading: false,
  error: null,
};

export const formReducer = createReducer(
  initialState,
  on(submitForm, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(submitFormSuccess, (state, { formData }) => ({
    ...state,
    formDataList: [...state.formDataList, formData],
    loading: false,
    error: null,
  })),
  on(submitFormFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // Edit
  on(editForm, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(editFormSuccess, (state, { index, formData }) => ({
    ...state,
    formDataList: [
      ...state.formDataList.slice(0, index),
      formData,
      ...state.formDataList.slice(index + 1),
    ],
    loading: false,
    error: null,
  })),
  on(editFormFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  // delete
  on(editFormFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(deleteForm, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(deleteFormSuccess, (state, { index }) => ({
    ...state,
    formDataList: [
      ...state.formDataList.slice(0, index),
      ...state.formDataList.slice(index + 1),
    ],
    loading: false,
    error: null,
  })),
  on(deleteFormFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
