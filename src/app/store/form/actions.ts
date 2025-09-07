import { createAction, props } from '@ngrx/store';

export const submitForm = createAction(
  '[Form] Submit Form',
  props<{ formData: any }>()
);

export const submitFormSuccess = createAction(
  '[Form] Submit Form Success',
  props<{ formData: any }>()
);

export const submitFormFailure = createAction(
  '[Form] Submit Form Failure',
  props<{ error: string }>()
);

export const editForm = createAction(
  '[Form] Edit Form',
  props<{ index: number, formData: any }>()
);

export const editFormSuccess = createAction(
  '[Form] Edit Form Success',
  props<{ index: number, formData: any }>()
);

export const editFormFailure = createAction(
  '[Form] Edit Form Failure',
  props<{ error: string }>()
);

export const deleteForm = createAction(
  '[Form] Delete Form',
  props<{ index: number }>()
);

export const deleteFormSuccess = createAction(
  '[Form] Delete Form Success',
  props<{ index: number }>()
);

export const deleteFormFailure = createAction(
  '[Form] Delete Form Failure',
  props<{ error: string }>()
);