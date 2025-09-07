import { Component, Inject, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {
  MatDialogModule,
  MAT_DIALOG_DATA,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { CommonModule } from '@angular/common';
import { MatNativeDateModule } from '@angular/material/core';
import moment from 'moment';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-edit-form',
  standalone: true,
  imports: [
   CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatRadioModule
  ],
  templateUrl: './edit-form.component.html',
  styleUrl: './edit-form.component.css',
})
export class EditFormComponent {
  private fb = inject(FormBuilder);
  formGroup: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<EditFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { index: number; formData: any }
  ) {
    this.formGroup = this.fb.group({
      description: [data.formData.description, Validators.required],
      address: this.fb.group({
        street: [data.formData.address.street, Validators.minLength(4)],
        city: [data.formData.address.city],
      }),
      isSubscribed: [data.formData.isSubscribed],
      date: [
        data.formData.date,
        [Validators.required, this.dateValidator.bind(this)],
      ],
      edition: [data.formData.edition],
    });
  }

  dateValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const value = control.value;
    if (!value) return null;
    if (value instanceof Date) return null;
    const isValid = moment(value, 'MM DD YYYY', true).isValid();
    return isValid ? null : { invalidDate: true };
  }

  onSave() {
    if (this.formGroup.valid) {
      this.dialogRef.close({
        index: this.data.index,
        formData: this.formGroup.value,
      });
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
