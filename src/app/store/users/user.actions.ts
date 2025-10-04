import { createAction, props } from '@ngrx/store';
import { Order, User } from '../../models/user.model';



export const addUser = createAction('[User] Add User', props<{ user: User }>());
export const updateUser = createAction('[User] Update User', props<{ user: User }>());
export const deleteUser = createAction('[User] Delete User', props<{ id: number }>());

export const selectUser = createAction('[User] Select User', props<{ id: number }>());
export const addOrder = createAction('[User] Add Order', props<{ userId: number; order: Order }>());
