import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { formReducer } from './store/form/reducer';
import { FormEffects } from './store/form/effects';
import { provideEffects } from '@ngrx/effects';
import { authReducer } from './store/login/login-reducer';
import { AuthEffects } from './store/login/login-effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideStore({ form: formReducer, auth: authReducer }),
    provideEffects([FormEffects, AuthEffects]),
  ],
};
