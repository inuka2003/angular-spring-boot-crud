import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeFormComponent } from '../employee-form/employee-form.component';
import { Page } from '../../models/page.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatCardModule,
    MatDialogModule,
    MatPaginatorModule,
    MatSnackBarModule
  ],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent {
  employees: Employee[] = [];
  displayedColumns: string[] = ['name', 'nic', 'email', 'address', 'city', 'mobileNo', 'createdUser', 'updatedUser', 'createdAt', 'updatedAt', 'actions'];
  searchTerm = '';
  pageNumber = 0;
  pageSize = 5;
  totalElements = 0;
  isDownloading = false;

  constructor(
    private employeeService: EmployeeService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.loadData();
  }

  loadData() {
    let obs = this.searchTerm.trim()
      ? this.employeeService.searchEmployees(this.searchTerm, this.pageNumber, this.pageSize)
      : this.employeeService.getEmployees(this.pageNumber, this.pageSize);

    obs.subscribe((page: Page<Employee>) => {
      this.employees = page.content;
      this.totalElements = page.totalElements;
    });
  }

  onSearchInput() {
    this.pageNumber = 0;
    this.loadData();
  }

  pageChanged(event: PageEvent) {
    this.pageNumber = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  openEmployeeForm(employee: Employee | null = null) {
    const dialogRef = this.dialog.open(EmployeeFormComponent, {
      width: '600px',
      data: { employee }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  addEmployee() {
    this.openEmployeeForm();
  }

  editEmployee(emp: Employee) {
    this.openEmployeeForm(emp);
  }

  deleteEmployee(id?: number) {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this employee?')) return;
    this.employeeService.deleteEmployee(id).subscribe(() => this.loadData());
  }

  downloadReport() {
    this.isDownloading = true;
    this.employeeService.downloadEmployeeReport().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `employee_report_${new Date().getTime()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        this.isDownloading = false;

        this.snackBar.open('Report downloaded successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      },
      error: (error) => {
        console.error('Error downloading report:', error);
        this.isDownloading = false;

        this.snackBar.open('Failed to download report. Please try again.', 'Close', {
          duration: 5000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }
}
