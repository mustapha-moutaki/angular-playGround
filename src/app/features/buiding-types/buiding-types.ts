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

  input="";
 isEmpty(): boolean{
  if(this.input.length === 0){
    return true
  }
  return false;
 }

isitEmpty():string {
  if(this.input === ""){
    return "is empty"
  }
  return "is not empty"
}

} 
