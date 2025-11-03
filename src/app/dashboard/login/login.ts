import { Component } from '@angular/core';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [
    DatePipe
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  protected year;

  constructor() {
    this.year = new Date();
  }
}
