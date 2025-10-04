import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable, map } from 'rxjs';
import { selectSelectedUser } from '../../store/users/user.selectors';
import { User, Order } from '../../models/user.model';
import { addOrder, updateUser } from '../../store/users/user.actions';
import { UserNameComponent } from '../user-name/user-name.component';
import { UserTotalComponent } from '../user-total/user-total.component';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [CommonModule, UserNameComponent, UserTotalComponent],
  templateUrl: './user-orders.component.html',
  styleUrls: ['./user-orders.component.css']
})
export class UserOrdersComponent {
  selectedUser$: Observable<User | null>;
  loading = false;
  private nextOrderId = 100;

  constructor(private store: Store) {
    this.selectedUser$ = this.store.select(selectSelectedUser).pipe(
      map(u => u ?? null)
    );
  }

  addRandomOrder(user: User) {
    const newOrder: Order = {
      id: this.nextOrderId++,
      amount: Math.floor(Math.random() * 200) + 50
    };
    this.store.dispatch(addOrder({ userId: user.id, order: newOrder }));
  }
}
