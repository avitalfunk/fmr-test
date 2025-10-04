import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user.model';
import { Store } from '@ngrx/store';
import { updateUser } from '../../store/users/user.actions';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent {
  @Input() user!: User;
  @Output() close = new EventEmitter<void>();

  editName: string = '';
  isNameValid: boolean = true;

  constructor(private store: Store) { }

  ngOnInit() {
    this.editName = this.user.name;
  }

  validateName() {
    const length = this.editName.trim().length;
    this.isNameValid = length > 0 && length <= 10;
  }

  onSave() {
    this.validateName();
    if (this.isNameValid) {
      const updated = { ...this.user, name: this.editName.trim() };
      this.store.dispatch(updateUser({ user: updated }));
      this.close.emit();
    }
  }

  onCancel() {
    this.close.emit();
  }
}
