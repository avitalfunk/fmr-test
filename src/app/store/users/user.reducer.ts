import { createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { User } from '../../models/user.model';
import * as UserActions from './user.actions';

export interface UserState extends EntityState<User> {
  selectedUserId: number | null;
}

export const adapter: EntityAdapter<User> = createEntityAdapter<User>();

export const initialState: UserState = adapter.addMany(
  [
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
  ],
  adapter.getInitialState({
    selectedUserId: null,
  })
);

export const userReducer = createReducer(
  initialState,

  on(UserActions.addUser, (state, { user }) => {
    const existing = state.entities[user.id];
    if (existing) {
      return adapter.updateOne({ id: user.id, changes: user }, state);
    }
    return adapter.addOne(user, state);
  }),

  on(UserActions.updateUser, (state, { user }) => {
    return adapter.updateOne({ id: user.id, changes: user }, state);
  }),

  on(UserActions.deleteUser, (state, { id }) => {
    return adapter.removeOne(id, state);
  }),

  on(UserActions.selectUser, (state, { id }) => ({
    ...state,
    selectedUserId: id
  })),

  on(UserActions.addOrder, (state, { userId, order }) => {
    const user = state.entities[userId];
    if (!user) return state;

    const updatedUser: User = {
      ...user,
      orders: [...user.orders, order]
    };

    return adapter.updateOne(
      { id: userId, changes: updatedUser },
      state
    );
  })
);

export const { selectAll, selectEntities } = adapter.getSelectors();
