import { Component, OnInit } from '@angular/core';
import { UserServiceService, User } from './../../service/user-service.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent implements OnInit {
  Users: User[] = [];
  constructor(private UserServiceService: UserServiceService) {}

  ngOnInit(): void {
    this.Users = this.UserServiceService.getUsers();
    console.log(this.Users);
  }
}
