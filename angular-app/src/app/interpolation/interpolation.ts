import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolation',
  imports: [],
  templateUrl: './interpolation.html',
  styleUrl: './interpolation.css',
})
export class Interpolation {
  name = 'Uday';
  title = 'Angular Interpolation demo';
  age = 25;
  isLoggedIn = false; 
  getGreeting(){
    return 'Welcome to angular interpolation demo'
  }
}
