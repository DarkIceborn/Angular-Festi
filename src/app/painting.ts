/*
* Név: Nagy Krisztián
* Csoport: Szoft II. Esti
* Dátum: 2026-12-17
*/

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PaintingData } from './painting-data';

@Injectable({
  providedIn: 'root'
})
export class Painting {

  private url = 'http://localhost:8000/api/paintings';

  constructor(private http: HttpClient) {}

  getPaintings() {
  return this.http.get<{
    success: boolean;
    data: PaintingData[];
  }>(this.url);
}

  createPainting(painting: PaintingData) {
    return this.http.post(this.url, painting);
  }

}