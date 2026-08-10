import { Routes } from '@angular/router';
import { Home } from './home/home';
import { StudentList } from './student-list/student-list';
import { StudentForm } from './student-form/student-form';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'students', component: StudentList },
  { path: 'students/add', component: StudentForm },
  { path: 'students/edit/:id', component: StudentForm },
  { path: '**', redirectTo: '' }
];
