package com.example.employee.service;

import com.example.employee.dto.EmployeeReportDTO;
import com.example.employee.entity.Employee;
import com.example.employee.repository.EmployeeRepository;
import net.sf.jasperreports.engine.*;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReportService {

    @Autowired
    private EmployeeRepository employeeRepository;

    public byte[] generateEmployeeReport() throws Exception {
        List<Employee> employees = employeeRepository.findAll();


        List<EmployeeReportDTO> reportData = employees.stream()
                .map(EmployeeReportDTO::new)
                .toList();

        InputStream inputStream = getClass().getResourceAsStream("/reports/Employee details.jrxml");
        if (inputStream == null) {
            throw new Exception("Report template not found");
        }

        JasperReport jasperReport = JasperCompileManager.compileReport(inputStream);
        JRBeanCollectionDataSource dataSource = new JRBeanCollectionDataSource(reportData);

        Map<String, Object> parameters = new HashMap<>();
        parameters.put("createdDate", new Date());
        parameters.put("createdUser", "admin");

        JasperPrint jasperPrint = JasperFillManager.fillReport(jasperReport, parameters, dataSource);
        return JasperExportManager.exportReportToPdf(jasperPrint);
    }
}