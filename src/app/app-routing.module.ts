

import { Directive, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RoutingggComponent } from './routinggg/routinggg.component';
import { DirectivesComponent } from './directives/directives.component';

const routes: Routes = [
  {path:'', component: DirectivesComponent},
  {path:'routingggComponent', component:RoutingggComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }





