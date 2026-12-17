/*
* Név: Nagy Krisztián
* Csoport: Szoft II. Esti
* Dátum: 2026-12-17
*/

import { Component, OnInit, signal } from '@angular/core';
import { Painting } from '../painting';
import { PaintingData } from '../painting-data';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-paintings',
  imports: [FormsModule],
  templateUrl: './paintings.html',
  styleUrl: './paintings.css'
})
export class Paintings implements OnInit {

  paintings = signal<PaintingData[]>([]);

  constructor(private paintingService: Painting) {}

  ngOnInit() {
    this.getPaintings();
  }

  getPaintings() {
  this.paintingService.getPaintings().subscribe({
    next: (response) => {
      if (response.success) {
        this.paintings.set(response.data);
      }
    },
    error: (error) => {
      console.error('Hiba az adatok lekérésekor:', error);
    }
  });
  }

  createPainting(form: NgForm) {

  if (form.invalid) {
    return;
  }

  const newPainting: PaintingData = form.value;

  this.paintingService.createPainting(newPainting).subscribe({
    next: (response) => {

      if (response && 'success' in response &&
          response.success === false) {
        console.error('Sikertelen mentés:', response);
        return;
      }

      console.log('Sikeres mentés:', response);

      this.getPaintings();

      form.resetForm();
    },

    error: (error) => {
      console.error('Hiba a mentés során:', error);
    }
  });

}

}