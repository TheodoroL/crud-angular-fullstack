import { Routes } from '@angular/router';
import { HomeTaskComponent } from './pages/home-task/home-task.component';
import { TaskComponent } from './pages/task/task.component';
export const routes: Routes = [
    {
        path: '',
        component: HomeTaskComponent
    },
    {
        path: 'task/:id',
        component: TaskComponent
    }
];
