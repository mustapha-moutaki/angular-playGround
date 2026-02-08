import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-buiding-types',
  imports: [FormsModule],
  templateUrl: './buiding-types.html',
  styleUrl: './buiding-types.css',
})
export class BuidingTypes {
 myname = "mustapha" // string
 myAge = 12; // number
 
 myFuntion(): string {
  return `this is my fucntion ${this.myname}`;
 }

  isDisabled(): boolean{
    return true;
  }

  username = 'Mustapha';

} 
