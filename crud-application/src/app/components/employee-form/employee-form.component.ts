import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';


@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './employee-form.component.html'
})
export class EmployeeFormComponent {
  model: Employee;

  constructor(
    private employeeService: EmployeeService,
    private dialogRef: MatDialogRef<EmployeeFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { employee: Employee | null },
    private snackBar: MatSnackBar
  ) {
    this.model = data.employee ? { ...data.employee } : {
      firstName: '',
      lastName: '',
      nic: ''
    };
  }

  onSubmit() {
    if (!this.model.firstName?.trim() || !this.model.lastName?.trim() || !this.model.nic?.trim()) {
      this.snackBar.open('First name, Last name and NIC are required!', 'Close', { duration: 3000 });
      return;
    }

    const request$ = this.model.id
      ? this.employeeService.updateEmployee(this.model.id, this.model)
      : this.employeeService.createEmployee(this.model);

    request$.subscribe({
      next: () => this.dialogRef.close(true),
      error: (err) => {

        const message = err.error?.error || 'Something went wrong!';
        this.snackBar.open(message, 'Close', {
          duration: 4000,
          panelClass: ['snackbar-error']
        });
      }
    });
  }
  onCancelClick() {
    this.dialogRef.close(false);
  }
}
