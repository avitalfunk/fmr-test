import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../models/user.model';
import { selectAllUsers, selectSelectedUserId } from '../../store/users/user.selectors';
import { addUser, selectUser, deleteUser } from '../../store/users/user.actions';
import { UserEditComponent } from '../user-edit/user-edit.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, UserEditComponent],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
  users$: Observable<User[]>;
  selectedUserId$: Observable<number | null>;
  editingUser: User | null = null;


  constructor(private store: Store, private router: Router) {
    this.users$ = this.store.select(selectAllUsers);
    this.selectedUserId$ = this.store.select(selectSelectedUserId);
  }

  addDummyUser(users: User[] = []) {
    const newId =
      users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;

    const names = [
      'Emma',
      'Liam',
      'Olivia',
      'Noah',
      'Ava',
      'Ethan',
      'Sophia',
      'Daniel',
      'Mia',
      'Benjamin'
    ];

    const randomName = names[Math.floor(Math.random() * names.length)];

    const newUser: User = {
      id: newId,
      name: `${randomName}`,
      orders: [
        { id: 1, amount: Math.floor(Math.random() * 200) + 50 },
        { id: 2, amount: Math.floor(Math.random() * 200) + 50 }
      ]
    };

    this.store.dispatch(addUser({ user: newUser }));
  }



  onSelect(id: number) {
    this.store.dispatch(selectUser({ id }));
    this.router.navigate(['/orders']);
  }

  onDelete(id: number) {
    this.store.dispatch(deleteUser({ id }));
  }

  onEdit(user: User) {
    this.editingUser = user;
  }

  closeEdit() {
    this.editingUser = null;
  }
}
