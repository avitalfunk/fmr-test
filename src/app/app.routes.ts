import { Routes } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserOrdersComponent } from './components/user-orders/user-orders.component';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', component: UserListComponent },
  { path: 'orders', component: UserOrdersComponent }
];
