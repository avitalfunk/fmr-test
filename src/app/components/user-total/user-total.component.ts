import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectSelectedUserWithTotal } from '../../store/users/user.selectors';

@Component({
  selector: 'app-user-total',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-total.component.html',
  styleUrls: ['./user-total.component.css']
})
export class UserTotalComponent {
  userWithTotal$: Observable<{ name: string; total: number } | null>;

  constructor(private store: Store) {
    this.userWithTotal$ = this.store.select(selectSelectedUserWithTotal);
  }
}
