import { Injectable } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

@Injectable({
  providedIn: 'root',
})
export class UserServiceService {
  Users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@gmail.com', age: 25 },
    { id: 2, name: 'Alice Smith', email: 'alice@gmail.com', age: 22 },
    { id: 3, name: 'Bob Lee', email: 'bob@gmail.com', age: 28 },
    { id: 4, name: 'Emma Brown', email: 'emma@gmail.com', age: 24 },
    { id: 5, name: 'Michael Clark', email: 'michael@gmail.com', age: 30 },
    { id: 6, name: 'Sophia Wilson', email: 'sophia@gmail.com', age: 21 },
    { id: 7, name: 'Daniel Johnson', email: 'daniel@gmail.com', age: 27 },
    { id: 8, name: 'Olivia Martin', email: 'olivia@gmail.com', age: 26 },
    { id: 9, name: 'James Anderson', email: 'james@gmail.com', age: 29 },
    { id: 10, name: 'Isabella Taylor', email: 'isabella@gmail.com', age: 23 },
  ];

  getUsers(): User[] {
    return this.Users;
  }
}
