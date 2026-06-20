import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {
  newgender = 'male';
  about ='';
  

  @ViewChild('f') sign!:NgForm;
  

  constructor(){

  }
  ngOnInit() : void{

  }
  OnFormSubmit(){
    debugger
    console.log(this.sign);
  }
}
