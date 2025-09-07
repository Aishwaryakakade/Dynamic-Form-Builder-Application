import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Store } from '@ngrx/store';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';
import { Actions, ofType } from '@ngrx/effects';
import { Observable, take } from 'rxjs';
import { AuthState } from '../../store/login/login-reducer';
import { login, loginSuccess } from '../../store/login/login-action';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  // creating dependency
  private formBuilder = inject(FormBuilder);
  private store = inject(Store<{ auth: AuthState }>);
  private router = inject(Router);
  private actions$ = inject(Actions);

  authState$: Observable<AuthState>;
  loginForm: FormGroup;

  constructor() {
    this.authState$ = this.store.select('auth');
    this.loginForm = this.formBuilder.group({
      username: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
          ),
        ],
      ],
      password: ['', Validators.required],
      role: ['admin', Validators.required],
    });

    this.actions$.pipe(ofType(loginSuccess), take(1)).subscribe(() => {
      this.store
        .select((s) => s.auth.user?.role)
        .pipe(take(1))
        .subscribe(() => {
          this.router.navigate(['/form']);
        });
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { role } = this.loginForm.value;
      this.store.dispatch(login({ role }));
    }
  }
}
