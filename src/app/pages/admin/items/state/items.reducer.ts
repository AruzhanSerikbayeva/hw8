import { createReducer, on } from '@ngrx/store';
import * as ItemsActions from './items.actions';
import { Item } from '../../../../services/items.service';

export const itemsFeatureKey = 'items';

export interface ItemsState {
  items: Item[];
  itemsLoading: boolean;
  itemsError: string | null;

  selectedItem: Item | null;
  itemLoading: boolean;
  itemError: string | null;
}

export const initialState: ItemsState = {
  items: [],
  itemsLoading: false,
  itemsError: null,

  selectedItem: null,
  itemLoading: false,
  itemError: null
};

export const itemsReducer = createReducer(
  initialState,

  // --- list
  on(ItemsActions.loadItems, (state) => ({
    ...state,
    itemsLoading: true,
    itemsError: null
  })),
  on(ItemsActions.loadItemsSuccess, (state, { items }) => ({
    ...state,
    items,
    itemsLoading: false,
    itemsError: null
  })),
  on(ItemsActions.loadItemsFailure, (state, { error }) => ({
    ...state,
    itemsLoading: false,
    itemsError: error
  })),

  // --- details
  on(ItemsActions.loadItem, (state) => ({
    ...state,
    selectedItem: null,
    itemLoading: true,
    itemError: null
  })),
  on(ItemsActions.loadItemSuccess, (state, { item }) => ({
    ...state,
    selectedItem: item,
    itemLoading: false,
    itemError: null
  })),
  on(ItemsActions.loadItemFailure, (state, { error }) => ({
    ...state,
    selectedItem: null,
    itemLoading: false,
    itemError: error
  }))
);
