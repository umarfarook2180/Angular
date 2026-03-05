import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { map, of } from 'rxjs';
import { SessionService } from '../services/session.service';
import { inject } from '@angular/core';

export function checkSeatsAvailable(
  sessionService: Pick<SessionService, 'checkSeats'> = inject(SessionService)
): AsyncValidatorFn {

  return (control: AbstractControl) => {

    if (!control.value) return of<ValidationErrors | null>(null);

    return sessionService.checkSeats(control.value).pipe(
      map(isAvailable =>
        isAvailable ? null : { seatsFull: true }
      )
    );
  };
}
