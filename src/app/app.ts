import { Component } from '@angular/core';
import { ListUsers } from './list-users/list-users'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListUsers], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}