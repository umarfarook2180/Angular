import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  save(contact: any) {
    console.log('Saving...', contact);
    return of(true).pipe(delay(500));
  }
}