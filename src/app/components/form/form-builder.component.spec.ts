import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { FormBuilderComponent } from './form-builder.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { Router } from '@angular/router';
import { Actions } from '@ngrx/effects';
import { of, Subject } from 'rxjs';
import { submitForm, submitFormSuccess } from '../../store/form/actions';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

describe('FormBuilderComponent', () => {
  let component: FormBuilderComponent;
  let fixture: ComponentFixture<FormBuilderComponent>;
  let store: MockStore;
  let routerSpy: jasmine.SpyObj<Router>;
  let actions$: Subject<any>;

  const initialState = {
    form: { data: [], loading: false },
    auth: { user: { role: 'admin' } },
  };

  beforeEach(() => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    actions$ = new Subject();

    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, MatCardModule, MatButtonModule],
      providers: [
        provideMockStore({ initialState }),
        { provide: Router, useValue: routerSpy },
        { provide: Actions, useValue: actions$ },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FormBuilderComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    const form = component.dragableForms;
    expect(form).toBeDefined();
    expect(form.get('description')?.value).toBe('');
    expect(form.get('address.street')?.value).toBe('');
  });

  it('should validate date correctly', () => {
    const control = component.dragableForms.get('date');
    control?.setValue('invalid-date');
    if (control) {
      expect(component.dateValidator(control)).toEqual({ invalidDate: true });
      control.setValue('09 07 2025');
      expect(component.dateValidator(control)).toBeNull();
    }

    control?.setValue('09 07 2025'); // valid MM DD YYYY
    if (control) {
      expect(component.dateValidator(control)).toEqual({ invalidDate: true });
      control.setValue('09 07 2025');
      expect(component.dateValidator(control)).toBeNull();
    }
  });

  it('should reorder formFields on drop', () => {
    const originalOrder = [...component.formFields];
    const event = {
      previousIndex: 0,
      currentIndex: 2,
    } as CdkDragDrop<any[]>;

    component.drop(event);
    expect(component.formFields[2].id).toBe(originalOrder[0].id);
  });

  it('should dispatch submitForm action on valid form submission', () => {
    const formSpy = spyOn(store, 'dispatch');
    component.dragableForms.patchValue({
      description: 'Test',
      address: { street: '123 St', city: 'City' },
      date: '09 07 2025',
    });
    component.onSubmit();
    expect(formSpy).toHaveBeenCalledWith(
      submitForm({ formData: component.dragableForms.value })
    );
  });

  it('should navigate to content-table on submitFormSuccess action', fakeAsync(() => {
    actions$.next(submitFormSuccess({ formData: {} }));
    tick();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/content-table']);
  }));
  it('should navigate based on role in goToContentDisplay', () => {
    component.goToContentDisplay();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['content-table']);
  });

  it('should alert if role is not admin in goToContentDisplay', () => {
    spyOn(window, 'alert');
    store.setState({
      form: { data: [], loading: false },
      auth: { user: { role: 'user' } },
    });
    component.goToContentDisplay();
    expect(window.alert).toHaveBeenCalledWith('You are not authorized');
  });
});
