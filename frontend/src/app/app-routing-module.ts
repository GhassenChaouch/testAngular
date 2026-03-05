import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AtelierListComponent } from './atelier-list/atelier-list.component';
import { AtelierFormComponent } from './atelier-form/atelier-form.component';

const routes: Routes = [
  { path: '', component: AtelierListComponent },
  { path: 'ateliers/nouveau', component: AtelierFormComponent },
  { path: 'ateliers/modifier/:id', component: AtelierFormComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
