import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { UserService } from '../../services/user.service';
import { selectUser } from './user.actions';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private userService = inject(UserService);


  loadUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(selectUser),
      switchMap(({ id }) =>
        this.userService.getUserDetails(id).pipe(
          map((data) => ({
            type: '[User API] Update Orders',
            id,
            orders: data.orders
          })),
          catchError(() => of({ type: '[User API] Load Failed' }))
        )
      )
    )
  );

}
