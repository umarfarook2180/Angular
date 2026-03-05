import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lastUpdated',
  standalone: true
})
export class LastUpdatedPipe implements PipeTransform {
  transform(value: Date): string {
    if (!value) return '';
    return new Date(value).toLocaleString();
  }
}