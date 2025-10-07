import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';
import { Page } from '../models/page.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl = 'http://localhost:8080/api/employees';

  constructor(private http: HttpClient) {}

  getEmployees(page: number, size: number): Observable<Page<Employee>> {
    return this.http.get<Page<Employee>>(`${this.baseUrl}?page=${page}&size=${size}`);
  }

  searchEmployees(keyword: string, page: number, size: number): Observable<Page<Employee>> {
    const trimmed = (keyword || '').trim();
    if (!trimmed) return this.getEmployees(page, size);
    return this.http.get<Page<Employee>>(`${this.baseUrl}/search?keyword=${encodeURIComponent(trimmed)}&page=${page}&size=${size}`);
  }

  createEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.baseUrl, employee);
  }

  updateEmployee(id: number, employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.baseUrl}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  downloadEmployeeReport(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/report`, { responseType: 'blob' });
  }
}

