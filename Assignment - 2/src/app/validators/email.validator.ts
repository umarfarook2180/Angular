import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function forbidDisposableEmail(blockedDomains: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {

    if (!control.value) return null;

    const email = control.value.toLowerCase();
    const domain = email.substring(email.lastIndexOf('@') + 1);

    if (blockedDomains.includes(domain)) {
      return { disposableEmail: true };
    }

    return null;
  };
}