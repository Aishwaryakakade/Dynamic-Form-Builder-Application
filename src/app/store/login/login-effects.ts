import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, delay, map, switchMap } from 'rxjs/operators';
import { login, loginFailure, loginSuccess } from './login-action';


@Injectable()
export class AuthEffects {
  constructor(private actions$: Actions) {}

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(login),
      switchMap(({ role }) =>
        of(role).pipe(
          delay(1000), // Simulate login delay
          map((r) => loginSuccess({ role: r })),
          catchError((error) =>
            of(loginFailure({ error: 'Login failed' }))
          )
        )
      )
    )
  );
}