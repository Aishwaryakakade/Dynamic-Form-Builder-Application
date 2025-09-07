import { Component, inject } from '@angular/core';
import { FormState } from '../../store/form/reducer';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { Observable, take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditFormComponent } from '../edit-form/edit-form.component';
import { deleteForm, editForm } from '../../store/form/actions';
import { logout } from '../../store/login/login-action';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { AuthState } from '../../store/login/login-reducer';
@Component({
  selector: 'app-content-display',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './content-display.component.html',
  styleUrl: './content-display.component.css',
})
export class ContentDisplayComponent {
  private store = inject(Store<{ form: FormState }>);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  formState$: Observable<FormState>;
  authState$: Observable<AuthState>;
  displayedColumns: string[] = [
    'description',
    'street',
    'city',
    'isSubscribed',
    'date',
    'edition',
    'actions',
  ];

  role$: Observable<string | null> = this.store.select(
    (s) => s.auth.user?.role
  );
  constructor() {
    this.formState$ = this.store.select('form');
    this.authState$ = this.store.select('auth');
  }

  openEditDialog(index: number, formData: any) {
    this.role$.pipe(take(1)).subscribe((role) => {
      if (role === 'admin') {
        const dialogRef = this.dialog.open(EditFormComponent, {
          width: '800px',
          data: { index, formData },
        });

        dialogRef.afterClosed().subscribe((result) => {
          if (result) {
            this.store.dispatch(
              editForm({ index: result.index, formData: result.formData })
            );
          }
        });
      } else {
        alert('You are not authorized to edit this form.');
      }
    });
  }

  deleteSubmission(index: number) {
    this.role$.pipe(take(1)).subscribe((role) => {
      if (role === 'admin') {
       this.store.dispatch(deleteForm({ index }));
      } else {
        alert('You are not authorized');
      }
    });
    
  }

  goBack() {
    this.router.navigate(['/form']);
  }

  onLogout() {
    this.store.dispatch(logout());
    this.router.navigate(['/login']);
  }
}
