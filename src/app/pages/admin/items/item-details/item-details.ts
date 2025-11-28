import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Item } from '../../../../services/items.service';
import * as ItemsActions from '../../items/state/items.actions';
import * as ItemsSelectors from '../../items/state/items.selectors';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-details.html',
  styleUrls: ['./item-details.css']
})
export class ItemDetailsComponent implements OnInit {
  item$!: Observable<Item | null>;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;

  constructor(private route: ActivatedRoute, private store: Store) {}

  ngOnInit() {
    this.item$ = this.store.select(ItemsSelectors.selectSelectedItem);
    this.loading$ = this.store.select(ItemsSelectors.selectItemLoading);
    this.error$ = this.store.select(ItemsSelectors.selectItemError);

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.store.dispatch(ItemsActions.loadItem({ id }));
    }
  }
}
