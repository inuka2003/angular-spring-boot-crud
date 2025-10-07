import { Component } from '@angular/core';
import {EmployeeListComponent} from './components/employee-list/employee-list.component';

@Component({
  selector: 'app-root',
  template: '<app-employee-list></app-employee-list>',
  imports: [
    EmployeeListComponent
  ],
  styleUrls: ['./app.component.scss']
})
export class AppComponent {}
