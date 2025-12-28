import { Component, OnInit, inject, signal } from '@angular/core';
import { Users } from '../services/users';
import { User } from '../user/user'; 

@Component({
  selector: 'app-list-users',
  standalone: true,
  imports: [User], 
  templateUrl: './list-users.html',
  styleUrls: ['./list-users.css'],
})
export class ListUsers implements OnInit {

  usersList = signal<any[]>([]); 
  isLoading = signal(false);
  errorMessage = signal(''); 

  private usersService = inject(Users);

  ngOnInit(): void {
    this.isLoading.set(true);
    this.usersService.getUsers().subscribe({
      next: (data) => {
        this.usersList.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('שגיאה בשליפת המשתמשים');
        this.isLoading.set(false);
      }
    });
  }
}