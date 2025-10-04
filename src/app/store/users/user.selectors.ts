import { createSelector, createFeatureSelector } from '@ngrx/store';
import { UserState, selectAll, selectEntities } from './user.reducer';

export const selectUserState = createFeatureSelector<UserState>('users');

export const selectAllUsers = createSelector(
  selectUserState,
  selectAll
);

export const selectSelectedUserId = createSelector(
  selectUserState,
  (state) => state.selectedUserId
);

export const selectUserEntities = createSelector(
  selectUserState,
  selectEntities
);

export const selectSelectedUser = createSelector(
  selectUserEntities,
  selectSelectedUserId,
  (entities, id) => (id !== null ? entities[id] : null)
);

export const selectSelectedUserOrders = createSelector(
  selectSelectedUser,
  (user) => (user ? user.orders : [])
);

export const selectSelectedUserWithTotal = createSelector(
  selectSelectedUser,
  (user) => {
    if (!user) return null;
    const total = user.orders?.reduce((sum, o) => sum + o.amount, 0) ?? 0;
    return { name: user.name, total };
  }
);

