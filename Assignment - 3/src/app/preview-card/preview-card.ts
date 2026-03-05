import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-preview-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './preview-card.html',
  styleUrl: './preview-card.scss'
})
export class PreviewCard {

  @Input() contact: any = {
    name: '',
    email: '',
    company: '',
    interest: 1
  };
}