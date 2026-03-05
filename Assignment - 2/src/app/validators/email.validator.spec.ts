import { forbidDisposableEmail } from './email.validator';
import { FormControl } from '@angular/forms';

describe('forbidDisposableEmail', () => {

  it('should reject disposable domain', () => {
    const validator = forbidDisposableEmail(['tempmail.com']);
    const control = new FormControl('test@tempmail.com');
    expect(validator(control)).toEqual({ disposableEmail: true });
  });

  it('should allow valid email', () => {
    const validator = forbidDisposableEmail(['tempmail.com']);
    const control = new FormControl('user@gmail.com');
    expect(validator(control)).toBeNull();
  });

});