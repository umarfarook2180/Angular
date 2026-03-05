import { checkSeatsAvailable } from './seats.validator';
import { FormControl } from '@angular/forms';
import { firstValueFrom, isObservable, of } from 'rxjs';

describe('checkSeatsAvailable', () => {

  it('should return error if seats full', async () => {
    const mockService = {
      checkSeats: () => of(false)
    };

    const validator = checkSeatsAvailable(mockService);
    const control = new FormControl('s2');
    const validationResult = validator(control);
    const result = isObservable(validationResult)
      ? await firstValueFrom(validationResult)
      : await validationResult;

    expect(result).toEqual({ seatsFull: true });
  });

});
