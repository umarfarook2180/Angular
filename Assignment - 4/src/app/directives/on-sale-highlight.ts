import { Directive, Input, HostBinding } from '@angular/core';

@Directive({
  selector: '[appOnSaleHighlight]',
  standalone: true
})
export class OnSaleHighlight {

  @Input() appOnSaleHighlight = false;

  @HostBinding('style.border')
  get border() {
    return this.appOnSaleHighlight ? '2px solid #ff4081' : '1px solid #ddd';
  }

  @HostBinding('style.backgroundColor')
  get background() {
    return this.appOnSaleHighlight ? '#fff0f5' : 'white';
  }
}