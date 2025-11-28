import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ItemsState, itemsFeatureKey } from './items.reducer';

// feature selector
export const selectItemsFeature = createFeatureSelector<ItemsState>(itemsFeatureKey);

// list selectors
export const selectItems = createSelector(
  selectItemsFeature,
  (state) => state.items
);

export const selectItemsLoading = createSelector(
  selectItemsFeature,
  (state) => state.itemsLoading
);

export const selectItemsError = createSelector(
  selectItemsFeature,
  (state) => state.itemsError
);

// detail selectors
export const selectSelectedItem = createSelector(
  selectItemsFeature,
  (state) => state.selectedItem
);

export const selectItemLoading = createSelector(
  selectItemsFeature,
  (state) => state.itemLoading
);

export const selectItemError = createSelector(
  selectItemsFeature,
  (state) => state.itemError
);
