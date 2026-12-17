/*
* Név: Nagy Krisztián
* Csoport: Szoft II. Esti
* Dátum: 2026-12-17
*/

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Paintings } from './paintings/paintings';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'paintings', component: Paintings },
  { path: 'about', component: About }
];