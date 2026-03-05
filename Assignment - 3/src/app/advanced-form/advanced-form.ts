import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, FormGroup } from '@angular/forms';
// import { ContactService } from '../contact.service';
import { ContactService } from '../contact';

@Component({
  selector: 'app-advanced-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './advanced-form.html',
  styleUrl: './advanced-form.scss'
})
export class AdvancedForm {

  @Output() contactChange = new EventEmitter<any>();

  form!: FormGroup;
  storedMessage = '';

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService
  ) {
    // ✅ Initialize form inside constructor
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      company: [''],
      interest: [1, [Validators.required, this.interestValidator]]
    });

    // Live preview
    this.form.valueChanges.subscribe(value => {
      this.contactChange.emit(value);
    });
  }

  interestValidator(control: AbstractControl) {
    const value = control.value;
    if (value < 1 || value > 5) {
      return { invalidInterest: true };
    }
    return null;
  }

  save() {
    if (this.form.invalid) return;

    this.contactService.save(this.form.value)
      .subscribe(() => {
        this.storedMessage = 'Stored!';
        this.form.reset({ interest: 1 });

        setTimeout(() => {
          this.storedMessage = '';
        }, 2000);
      });
  }

  reset() {
    this.form.reset({ interest: 1 });
  }
}