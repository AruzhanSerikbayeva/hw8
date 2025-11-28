import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ItemsService } from '../../../../services/items.service';
import * as ItemsActions from './items.actions';
import { catchError, map, of, switchMap } from 'rxjs';

@Injectable()
export class ItemsEffects {
  constructor(private actions$: Actions, private itemsService: ItemsService) {}

  loadItems$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemsActions.loadItems),
      switchMap(({ query }) =>
        this.itemsService.getItems(query).pipe(
          map(items => ItemsActions.loadItemsSuccess({ items })),
          catchError(err => of(ItemsActions.loadItemsFailure({ error: err?.message || 'Failed to load items' })))
        )
      )
    )
  );

  loadItem$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ItemsActions.loadItem),
      switchMap(({ id }) =>
        this.itemsService.getItemById(id).pipe(
          map(item => ItemsActions.loadItemSuccess({ item })),
          catchError(err => of(ItemsActions.loadItemFailure({ error: err?.message || 'Failed to load item' })))
        )
      )
    )
  );
}
