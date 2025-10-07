package com.example.employee.dto;

import com.example.employee.entity.Employee;
import lombok.Data;

import java.time.ZoneId;
import java.util.Date;

@Data
public class EmployeeReportDTO {
    private String name;
    private String nic;
    private String address;
    private String city;
    private String mobileNo;
    private String email;
    private String createdUser;
    private String updatedUser;
    private Date createdAt;
    private Date updatedAt;

    public EmployeeReportDTO(Employee e) {
        this.name = e.getName();
        this.nic = e.getNic();
        this.address = e.getAddress();
        this.city = e.getCity();
        this.mobileNo = e.getMobileNo();
        this.email = e.getEmail();
        this.createdUser = e.getCreatedUser();
        this.updatedUser = e.getUpdatedUser();
        this.createdAt = e.getCreatedAt() != null
                ? Date.from(e.getCreatedAt().atZone(ZoneId.systemDefault()).toInstant())
                : null;
        this.updatedAt = e.getUpdatedAt() != null
                ? Date.from(e.getUpdatedAt().atZone(ZoneId.systemDefault()).toInstant())
                : null;
    }
}
