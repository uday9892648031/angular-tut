import { Component } from '@angular/core';

@Component({
  selector: 'app-event-binding',
  imports: [],
  templateUrl: './event-binding.html',
  styleUrl: './event-binding.css',
})
export class EventBinding {
  count = 0;
  name = ''
  eventName = '';
  increment() {
  this.count++;
  }

  decrement(){
    this.count--;
  }

  reset(){
    this.count = 0;
  }

  getVal(name:String){
    this.name = `Hello ${name}`;
    return this.name;
  }

  onInputChange(event:Event){
    this.eventName = (event.target as any).value;
    return this.eventName;
  }
}
