import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { deleteForm, deleteFormFailure, deleteFormSuccess, editForm, editFormFailure, editFormSuccess, submitForm, submitFormFailure, submitFormSuccess } from './actions';
import { catchError, delay, map, switchMap, tap } from 'rxjs';
import { of, pipe } from 'rxjs';

@Injectable()
export class FormEffects {
  private actions$ = inject(Actions);

  submitForm$ = createEffect(() =>
    this.actions$.pipe(
      ofType(submitForm),
      tap(({ formData }) =>
        console.log('➡️ submitForm action received:', formData)
      ),

      switchMap(({ formData }) =>
        of(formData).pipe(
          delay(1000),
          map((data) => {
            console.log(' submitFormSuccess with data:', data);
            return submitFormSuccess({ formData: data });
          }),
          catchError((error) => {
            console.error('submitFormFailure:', error);
            return of(
              submitFormFailure({
                error: ' call failed: ' + error.message,
              })
            );
          })
        )
      )
    )
  );

   editForm$ = createEffect(() => {
    console.log('editForm$ effect initialized');
    return this.actions$.pipe(
      ofType(editForm),
      switchMap(({ index, formData }) => {
        console.log('Processing editForm action for index:', index, 'data:', formData);
        return of({ index, formData }).pipe(
          delay(1000),
          map(({ index, formData }) => {
            console.log(' edit success:', formData);
            return editFormSuccess({ index, formData });
          }),
          catchError((error) => {
            console.error(' edit error:', error);
            return of(editFormFailure({ error: ' edit failed: ' + error.message }));
          })
        );
      })
    );
  });

  deleteForm$ = createEffect(() => {
    console.log('deleteForm$ effect initialized');
    return this.actions$.pipe(
      ofType(deleteForm),
      switchMap(({ index }) => {
        console.log('Processing deleteForm action for index:', index);
        return of(index).pipe(
          delay(1000),
          map((index) => {
            console.log(' delete success for index:', index);
            return deleteFormSuccess({ index });
          }),
          catchError((error) => {
            console.error(' delete error:', error);
            return of(deleteFormFailure({ error: ' delete failed: ' + error.message }));
          })
        );
      })
    );
  });
}
