import { Component, OnInit } from '@angular/core';
import { Item } from '../../../../services/items.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemCard } from '../item-card/item-card';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as ItemsActions from '../../items/state/items.actions';
import * as ItemsSelectors from '../../items/state/items.selectors';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ItemCard],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css']
})
export class ItemsListComponent implements OnInit {
  items$!: Observable<Item[]>;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;

  searchQuery = '';
  private searchSubject = new Subject<string>();

  constructor(private route: ActivatedRoute, private router: Router, private store: Store) {}

  ngOnInit() {
    // Selectors
    this.items$ = this.store.select(ItemsSelectors.selectItems);
    this.loading$ = this.store.select(ItemsSelectors.selectItemsLoading);
    this.error$ = this.store.select(ItemsSelectors.selectItemsError);

    // Подписка на query params — при изменении dispatchим загрузку
    this.route.queryParamMap.subscribe(params => {
      this.searchQuery = params.get('q') || '';
      this.store.dispatch(ItemsActions.loadItems({ query: this.searchQuery || undefined }));
    });

    // Debounce для ввода
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(query => {
      // меняем URL — это снова запустит загрузку через предыдущую подписку
      this.router.navigate([], { queryParams: { q: query } });
    });
  }

  onSearchInput() {
    this.searchSubject.next(this.searchQuery);
  }
}
