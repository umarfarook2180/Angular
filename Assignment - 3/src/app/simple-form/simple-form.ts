import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-simple-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './simple-form.html',
  styleUrl: './simple-form.scss'
})
export class SimpleForm {

  @Output() contactChange = new EventEmitter<any>();

  contact = {
    name: '',
    email: '',
    company: '',
    interest: 1
  };

  updatePreview() {
    this.contactChange.emit(this.contact);
  }

  resetForm(form: any) {
    form.reset();
    this.contactChange.emit({
      name: '',
      email: '',
      company: '',
      interest: 1
    });
  }
}