import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  getUsers(): Observable<User[]> {
    const mockUsers: User[] = [
      {
        id: 1,
        name: 'Alice',
        orders: [
          { id: 1, amount: 120 },
          { id: 2, amount: 80 },
        ],
      },
      {
        id: 2,
        name: 'Bob',
        orders: [{ id: 1, amount: 150 }],
      },
      {
        id: 3,
        name: 'Charlie',
        orders: [],
      },
    ];

    return of(mockUsers).pipe(delay(1000));
  }

  getUserDetails(id: number): Observable<Partial<User>> {
    const mockOrders = [
      { id: 1, amount: Math.floor(Math.random() * 200) + 50 },
      { id: 2, amount: Math.floor(Math.random() * 200) + 50 }
    ];
    return of({ orders: mockOrders }).pipe(delay(1000));
  }
}
