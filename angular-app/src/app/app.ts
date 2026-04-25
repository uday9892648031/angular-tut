import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HellWorld } from "./hell-world/hell-world";
import { Interpolation } from './interpolation/interpolation';
import { EventBinding } from './event-binding/event-binding';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HellWorld,Interpolation,EventBinding],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');
}
