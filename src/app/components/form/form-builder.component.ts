import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import moment from 'moment';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
} from '@angular/cdk/drag-drop';
import { MatRadioModule } from '@angular/material/radio';
import { Store } from '@ngrx/store';
import { FormState } from '../../store/form/reducer';
import { Observable, take } from 'rxjs';
import { submitForm, submitFormSuccess } from '../../store/form/actions';
import { Router } from '@angular/router';
import { Actions, ofType } from '@ngrx/effects';
import { AuthState } from '../../store/login/login-reducer';
@Component({
  selector: 'app-form-builder',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    DragDropModule,
    MatRadioModule,
  ],
  templateUrl: './form-builder.component.html',
  styleUrl: './form-builder.component.css',
})
export class FormBuilderComponent {
  private formBuilder = inject(FormBuilder);
  private store = inject(Store<{ form: FormState }>);
  private router = inject(Router);
  private actions$ = inject(Actions);
  formState$: Observable<FormState>;

  private authStore = inject(Store<{ auth: AuthState }>);
  role$: Observable<string | null> = this.store.select(
    (s) => s.auth.user?.role
  );

  dragableForms = this.formBuilder.group({
    description: ['', Validators.required],
    address: this.formBuilder.group({
      street: ['', Validators.minLength(4)],
      city: [''],
    }),
    isSubscribed: [''],
    date: ['', [Validators.required, this.dateValidator]],
    edition: [''],
  });
  // Array to track the order of form fields
  formFields = [
    { id: 'description', type: 'input', label: 'Description' },
    { id: 'address', type: 'group', label: 'Address' },
    { id: 'isSubscribed', type: 'checkbox', label: 'Subscribe to Newsletter' },
    { id: 'date', type: 'datepicker', label: 'Date (MM DD YYYY)' },
    { id: 'edition', type: 'radio', label: 'Edition' },
  ];

  constructor() {
    this.formState$ = this.store.select('form');

    this.authStore
      .select((state) => state.auth.user?.role)
      .subscribe((role) => {
        console.log('User role in Builder:', role);
      });

    // Navigate to display component after successful submission
    this.actions$.pipe(ofType(submitFormSuccess), take(1)).subscribe(() => {
      this.router.navigate(['/content-table']);
    });
  }

  dateValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;

    // strict parsing with format MM DD YYYY
    const isValid = moment(value, 'MM DD YYYY', true).isValid();
    return isValid ? null : { invalidDate: true };
  }

  drop(event: CdkDragDrop<any[]>) {
    // Reorder the formFields array
    moveItemInArray(this.formFields, event.previousIndex, event.currentIndex);
  }

  onSubmit() {
    if (this.dragableForms.valid) {
      this.store.dispatch(submitForm({ formData: this.dragableForms.value }));
    }
  }

  goToContentDisplay() {
    this.role$.pipe(take(1)).subscribe((role) => {
      if (role === 'admin') {
        this.router.navigate(['content-table']);
      } else {
        alert('You are not authorized');
      }
    });
  }
}
