import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { AuthState } from '../store/login/login-reducer';

export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return () => {
    const store = inject(Store<{ auth: AuthState }>);
    const router = inject(Router);

    return store
      .select((s) => s.auth.user?.role)
      .pipe(
        take(1),
        map((role) => {
          if (!role || !allowedRoles.includes(role)) {
            router.navigate(['/from']);
            return false;
          }
          return true;
        })
      );
  };
};
