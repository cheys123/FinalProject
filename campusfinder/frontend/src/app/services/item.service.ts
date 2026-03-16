import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item, ItemsResponse, StatsResponse } from '../models/item.model';

@Injectable({ providedIn: 'root' })
export class ItemService {
  private api = '/api/items';

  constructor(private http: HttpClient) {}

  getAll(filters: {
    type?: string;
    category?: string;
    location?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  } = {}): Observable<ItemsResponse> {
    let params = new HttpParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params = params.set(k, String(v));
    });
    return this.http.get<ItemsResponse>(this.api, { params });
  }

  getStats(): Observable<StatsResponse> {
    return this.http.get<StatsResponse>(`${this.api}/stats`);
  }

  getById(id: string): Observable<Item> {
    return this.http.get<Item>(`${this.api}/${id}`);
  }

  create(formData: FormData): Observable<Item> {
    return this.http.post<Item>(this.api, formData);
  }

  markClaimed(id: string): Observable<Item> {
    return this.http.patch<Item>(`${this.api}/${id}/claim`, {});
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.api}/${id}`);
  }
}
