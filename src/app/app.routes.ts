import { Routes } from '@angular/router';
import { RouterLink, Route } from '@angular/router';
import { Employee } from './employee/employee';
import { Prac6 } from './prac6/prac6';

export const routes: Routes = [
    {
        path:'employee', component:Employee
    },
    {
        path:'comments', component:Prac6
    }
];
