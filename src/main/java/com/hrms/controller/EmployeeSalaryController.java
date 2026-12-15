
package com.hrms.controller;

import com.hrms.entity.Employee;
import com.hrms.entity.Payroll;
import com.hrms.repository.EmployeeRepository;
import com.hrms.repository.PayrollRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employee")
public class EmployeeSalaryController {

    private final EmployeeRepository employeeRepository;
    private final PayrollRepository payrollRepository;

    public EmployeeSalaryController(
            EmployeeRepository employeeRepository,
            PayrollRepository payrollRepository) {

        this.employeeRepository = employeeRepository;
        this.payrollRepository = payrollRepository;
    }

    @GetMapping("/salary")
    public ResponseEntity<?> viewSalary(Authentication authentication) {

        Employee employee = employeeRepository
                .findByEmail(authentication.getName())
                .orElse(null);

        if (employee == null) {
            return ResponseEntity.notFound().build();
        }

        List<Payroll> payrolls =
                payrollRepository.findByEmployee_Id(employee.getId());

        List<SalaryResponse> response = payrolls.stream()
                .map(p -> new SalaryResponse(
                        p.getId(),
                        p.getPayrollMonth(),
                        p.getPayrollYear(),
                        p.getBasicSalary(),
                        p.getAllowances(),
                        p.getDeductions(),
                        p.getNetSalary(),
                        p.getGeneratedDate()
                ))
                .toList();

        return ResponseEntity.ok(response);
    }

    public record SalaryResponse(
            Long id,
            Integer payrollMonth,
            Integer payrollYear,
            java.math.BigDecimal basicSalary,
            java.math.BigDecimal allowances,
            java.math.BigDecimal deductions,
            java.math.BigDecimal netSalary,
            java.time.LocalDate generatedDate
    ) {}
}
