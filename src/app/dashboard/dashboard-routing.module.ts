import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Login } from './login/login';
import {NotFound} from './not-found/not-found';
// import { AdminComponent } from './admin/admin.component';

const routes: Routes = [
    {
        path: 'login',
        component: Login
    },
    {
        path: 'admin',
        loadChildren: () => import('./admin/admin-module').then(m => m.AdminModule),
        // canActivate: [AuthGuard] // Add a guard to protect this route
    },
    {
        path: '404',
        component: NotFound
    },
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: '404'
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class DashboardRoutingModule { }
