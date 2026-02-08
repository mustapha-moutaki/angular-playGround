import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';


@Component({
  selector: 'app-buiding-types',
  imports: [FormsModule, NgFor],
  templateUrl: './buiding-types.html',
  styleUrl: './buiding-types.css',
})
export class BuidingTypes {

 
  
  username = '';
  isEmpty ():boolean{
    if(this.username.length == 0){
      return true;
    }
    return false;
  }

   sayHello():void {
     alert(`hello ${this.username}`);
  }

} 
