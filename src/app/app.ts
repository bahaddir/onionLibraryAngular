import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { CategoryManagerComponent } from './components/category-manager/category-manager';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CategoryManagerComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'OnionLibrary';
}