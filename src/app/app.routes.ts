import { Routes } from '@angular/router';
import { UserFormComponent } from './components/user-form/user-form.component';
import { ContentDisplayComponent } from './components/content-display/content-display.component';
import { authGuard } from './gaurds/auth.gaurd';
import { roleGuard } from './gaurds/role.gaurd';
import { LoginComponent } from './components/login/login.component';
import { FormBuilderComponent } from './components/form/form-builder.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'form',
    component: FormBuilderComponent,
    canActivate: [authGuard,],
  },
  {
    path: 'content-table',
    component: ContentDisplayComponent,
    canActivate: [authGuard, ],
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
];
