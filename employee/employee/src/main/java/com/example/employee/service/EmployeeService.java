package com.example.employee.service;

import com.example.employee.entity.Employee;
import com.example.employee.exception.ValidationException;
import com.example.employee.repository.EmployeeRepository;
import com.example.employee.validator.EmployeeValidator;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeService(EmployeeRepository repo) {
        this.repo = repo;
    }

    public Page<Employee> getAllEmployees(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Page<Employee> searchEmployees(String keyword, Pageable pageable) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllEmployees(pageable);
        }
        return repo.searchEmployees(keyword, pageable);
    }

    public Employee getEmployee(Long id) {
        return repo.findById(id).orElse(null);
    }

    public Employee saveEmployee(Employee employee) {
        EmployeeValidator.validate(employee);

        // Check NIC uniqueness
        Optional<Employee> existingNic = repo.findByNic(employee.getNic());
        if (existingNic.isPresent() && !existingNic.get().getId().equals(employee.getId())) {
            throw new ValidationException("NIC already exists");
        }

        // Check email uniqueness
        if (employee.getEmail() != null) {
            Optional<Employee> existingEmail = repo.findByEmail(employee.getEmail());
            if (existingEmail.isPresent() && !existingEmail.get().getId().equals(employee.getId())) {
                throw new ValidationException("Email already exists");
            }
        }

        // Check mobileNo uniqueness
        if (employee.getMobileNo() != null) {
            Optional<Employee> existingMobile = repo.findByMobileNo(employee.getMobileNo());
            if (existingMobile.isPresent() && !existingMobile.get().getId().equals(employee.getId())) {
                throw new ValidationException("Mobile number already exists");
            }
        }

        // Set created/updated info
        if (employee.getCreatedUser() == null) {
            employee.setCreatedUser("admin");
            employee.setCreatedAt(LocalDateTime.now());
        }
        employee.setUpdatedUser("admin");
        employee.setUpdatedAt(LocalDateTime.now());

        return repo.save(employee);
    }

    public void deleteEmployee(Long id) {
        repo.deleteById(id);
    }
}