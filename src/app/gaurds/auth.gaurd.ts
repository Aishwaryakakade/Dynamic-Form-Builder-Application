import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { AuthState } from '../store/login/login-reducer';

export const authGuard: CanActivateFn = () => {
  const store = inject(Store<{ auth: AuthState }>);
  const router = inject(Router);

  return store.select(s => s.auth.loggedIn).pipe(
    take(1),
    map(loggedIn => {
      if (!loggedIn) {
        router.navigate(['/login']);
        return false;
      }
      return true;
    })
  );
};