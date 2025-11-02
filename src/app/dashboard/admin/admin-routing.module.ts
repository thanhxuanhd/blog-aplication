import {RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {Admin} from './admin';

const routes: Routes = [
  {
    path: '',
    component: Admin
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {
}
