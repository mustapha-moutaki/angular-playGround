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

   books = [
  { title: 'Clean Code', available: true },
  { title: 'Angular Guide', available: false }
];



} 
