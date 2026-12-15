
package com.hrms.controller;

import com.hrms.dto.PayrollRequest;
import com.hrms.entity.Payroll;
import com.hrms.service.PayrollService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "*")
public class PayrollController {

    private final PayrollService payrollService;

    public PayrollController(PayrollService payrollService) {
        this.payrollService = payrollService;
    }

    @PostMapping
    public Payroll generatePayroll(@RequestBody PayrollRequest request) {
        return payrollService.generatePayroll(request);
    }

    @GetMapping
    public List<Payroll> getAllPayroll() {
        return payrollService.getAllPayroll();
    }

    @GetMapping("/{id}")
    public Payroll getPayrollById(@PathVariable Long id) {
        return payrollService.getPayrollById(id);
    }

    @GetMapping("/employee/{employeeId}")
    public List<Payroll> getPayrollByEmployee(@PathVariable Long employeeId) {
        return payrollService.getPayrollByEmployee(employeeId);
    }

    @DeleteMapping("/{id}")
    public String deletePayroll(@PathVariable Long id) {
        payrollService.deletePayroll(id);
        return "Payroll deleted successfully";
    }
}
