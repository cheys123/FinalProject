import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { BrowseComponent } from './components/browse/browse.component';
import { ReportLostComponent } from './components/report-lost/report-lost.component';
import { ReportFoundComponent } from './components/report-found/report-found.component';
import { ItemDetailComponent } from './components/item-detail/item-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'browse', component: BrowseComponent },
  { path: 'report-lost', component: ReportLostComponent },
  { path: 'report-found', component: ReportFoundComponent },
  { path: 'item/:id', component: ItemDetailComponent },
  { path: '**', redirectTo: '' },
];
