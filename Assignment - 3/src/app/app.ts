import { Component } from '@angular/core';
import { SimpleForm } from './simple-form/simple-form';
import { AdvancedForm } from './advanced-form/advanced-form';
import { PreviewCard } from './preview-card/preview-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SimpleForm,
    AdvancedForm,
    PreviewCard
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'BrightWave Smart Contact Card';
  isAdvanced = false;

  toggleMode() {
    this.isAdvanced = !this.isAdvanced;
  }
  currentContact: any = {
    name: '',
    email: '',
    company: '',
    interest: 1
  };

  clearPreview() {
  this.currentContact = {
    name: '',
    email: '',
    company: '',
    interest: 1
  };
}
}