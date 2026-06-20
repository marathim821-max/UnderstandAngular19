import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemplateForm } from './template-form/template-form';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',  
  standalone: true,
  imports: [RouterOutlet,TemplateForm,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('understandingAngularApplication19');
}
