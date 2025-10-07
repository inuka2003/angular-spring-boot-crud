package com.example.employee.validator;

import com.example.employee.entity.Employee;
import com.example.employee.exception.ValidationException;

public class EmployeeValidator {

    public static void validate(Employee e) {
        if (e.getFirstName() == null || e.getFirstName().trim().isEmpty()) {
            throw new ValidationException("First name is required");
        }

        if (!e.getFirstName().matches("^[A-Za-z]+$")) {
            throw new ValidationException("First name must contain letters only");
        }

        if (e.getLastName() == null || e.getLastName().trim().isEmpty()) {
            throw new ValidationException("Last name is required");
        }

        if (!e.getLastName().matches("^[A-Za-z]+$")) {
            throw new ValidationException("Last name must contain letters only");
        }

        if (e.getNic() == null || !e.getNic().matches("^[0-9]{9}[Vv]$|^[0-9]{12}$")) {
            throw new ValidationException("NIC must be 9 digits + 'V' or 12 digits");
        }

        if (e.getEmail() != null && !e.getEmail().isEmpty() &&
                !e.getEmail().matches("^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")) {
            throw new ValidationException("Invalid email format");
        }

        if (e.getMobileNo() != null && !e.getMobileNo().isEmpty() &&
                !e.getMobileNo().matches("^[0-9]{10}$")) {
            throw new ValidationException("Mobile number must be 10 digits");
        }
    }
}
