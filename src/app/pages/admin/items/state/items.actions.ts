import { createAction, props } from '@ngrx/store';
// Update the import path below if 'items.service' is located elsewhere
import { Item } from '../../../../services/items.service';
// If the file does not exist, create it or correct the path, e.g.:
// import { Item } from '../../../../services/items.service';

// Load list
export const loadItems = createAction(
  '[Items] Load Items',
  props<{ query?: string }>()
);

export const loadItemsSuccess = createAction(
  '[Items] Load Items Success',
  props<{ items: Item[] }>()
);

export const loadItemsFailure = createAction(
  '[Items] Load Items Failure',
  props<{ error: string }>()
);

// Load single item
export const loadItem = createAction(
  '[Items] Load Item',
  props<{ id: string | number }>()
);

export const loadItemSuccess = createAction(
  '[Items] Load Item Success',
  props<{ item: Item }>()
);

export const loadItemFailure = createAction(
  '[Items] Load Item Failure',
  props<{ error: string }>()
);
