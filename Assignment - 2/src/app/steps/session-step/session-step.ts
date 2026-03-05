import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';

interface Session {
  id: string;
  title: string;
  date: string;
  price: number;
  seats: number;
}

@Component({
  selector: 'app-session-step',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    MatCardModule
  ],
  templateUrl: './session-step.html',
  styleUrl: './session-step.css'
})
export class SessionStep implements OnInit {

  @Input() sessions!: FormArray;

  constructor(private fb: FormBuilder) {}

  availableSessions: Session[] = [
    {
      id: 's1',
      title: 'AI & Future Tech',
      date: '20 May 2025',
      price: 199,
      seats: 5
    },
    {
      id: 's2',
      title: 'Cloud Native Architecture',
      date: '21 May 2025',
      price: 149,
      seats: 0
    },
    {
      id: 's3',
      title: 'Cyber Security Trends',
      date: '22 May 2025',
      price: 179,
      seats: 8
    }
  ];

  ngOnInit() {}

  toggleSession(session: Session, checked: boolean) {

    if (checked) {
      this.sessions.push(this.fb.control(session.id));
    } else {
      const index = this.sessions.controls.findIndex(
        control => control.value === session.id
      );
      this.sessions.removeAt(index);
    }

    this.sessions.updateValueAndValidity();
  }

}