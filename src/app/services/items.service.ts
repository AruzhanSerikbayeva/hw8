import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Item {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

@Injectable({ providedIn: 'root' })
export class ItemsService {
  private apiUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  // Получение списка товаров с бэкенд-поиском
  getItems(query?: string): Observable<Item[]> {
    let params = new HttpParams();
    if (query) {
      params = params.set('q', query); // Отправляем query на бэк
    }
    return this.http.get<Item[]>(this.apiUrl, { params });
  }

  // Получение одного товара по ID
  getItemById(id: number | string): Observable<Item> {
    return this.http.get<Item>(`${this.apiUrl}/${id}`);
  }
}
