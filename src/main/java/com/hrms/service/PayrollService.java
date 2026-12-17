
package com.hrms.service;

import com.hrms.dto.PayrollRequest;
import com.hrms.entity.Employee;
import com.hrms.entity.Payroll;
import com.hrms.repository.EmployeeRepository;
import com.hrms.repository.PayrollRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class PayrollService {

    private final PayrollRepository payrollRepository;
    private final EmployeeRepository employeeRepository;

    public PayrollService(PayrollRepository payrollRepository,
                          EmployeeRepository employeeRepository) {
        this.payrollRepository = payrollRepository;
        this.employeeRepository = employeeRepository;
    }

    public Payroll generatePayroll(PayrollRequest request) {

        if (request.getEmployeeId() == null)
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Employee ID is required");

        if (request.getPayrollMonth() == null ||
                request.getPayrollMonth() < 1 ||
                request.getPayrollMonth() > 12)
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid payroll month");

        if (request.getPayrollYear() == null ||
                request.getPayrollYear() < 2000 ||
                request.getPayrollYear() > 2100)
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid payroll year");

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "No employee found with this ID"));

        if (payrollRepository.existsByEmployee_IdAndPayrollMonthAndPayrollYear(
                request.getEmployeeId(),
                request.getPayrollMonth(),
                request.getPayrollYear()))
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Payroll already generated for this month");

        BigDecimal basic = employee.getBasicSalary();
        BigDecimal allowances = employee.getAllowances();
        BigDecimal deductions = employee.getDeductions();

        if (basic == null || allowances == null || deductions == null)
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Employee salary details are incomplete");

        Payroll payroll = new Payroll();
        payroll.setEmployee(employee);
        payroll.setPayrollMonth(request.getPayrollMonth());
        payroll.setPayrollYear(request.getPayrollYear());
        payroll.setBasicSalary(basic);
        payroll.setAllowances(allowances);
        payroll.setDeductions(deductions);
        payroll.setNetSalary(basic.add(allowances).subtract(deductions));
        payroll.setGeneratedDate(LocalDate.now());

        return payrollRepository.save(payroll);
    }

    public List<Payroll> getAllPayroll() {
        return payrollRepository.findAll();
    }

    public Payroll getPayrollById(Long id) {
        return payrollRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Payroll not found"));
    }

    public List<Payroll> getPayrollByEmployee(Long employeeId) {

        if (employeeId == null ||
                !employeeRepository.existsById(employeeId))
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "No employee found with this ID");

        return payrollRepository.findByEmployee_Id(employeeId);
    }

    public void deletePayroll(Long id) {
        payrollRepository.delete(getPayrollById(id));
    }
}
