import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from '@angular/forms';

export function matchPasswords(
  control: AbstractControl,
): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmation = control.get('confirmation')?.value;
  return typeof password === 'string' && password === confirmation
    ? null
    : { mismatch: true };
}

export function createRegistrationForm() {
  return new FormGroup(
    {
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(12)],
      }),
      confirmation: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      consent: new FormControl(false, {
        nonNullable: true,
        validators: [Validators.requiredTrue],
      }),
    },
    { validators: [matchPasswords] },
  );
}

export function createLine(initial = '') {
  return new FormControl(initial, {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/\S/)],
  });
}

export function createSkillForm() {
  const skills = new FormArray([createLine()]);
  return {
    form: new FormGroup({ skills }),
    append(value = '') {
      skills.push(createLine(value));
    },
    remove(index: number) {
      if (!Number.isSafeInteger(index) || index < 0 || index >= skills.length)
        return;
      skills.removeAt(index);
    },
  };
}
