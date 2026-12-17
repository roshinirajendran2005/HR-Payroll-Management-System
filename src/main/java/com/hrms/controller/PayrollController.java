
package com.hrms.controller;

import com.hrms.dto.PayrollRequest;
import com.hrms.entity.Payroll;
import com.hrms.service.PayrollService;
import com.hrms.service.ActivityLogService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "*")
public class PayrollController {

    private final PayrollService payrollService;
    private final ActivityLogService activityLogService;

    public PayrollController(
            PayrollService payrollService,
            ActivityLogService activityLogService) {

        this.payrollService = payrollService;
        this.activityLogService = activityLogService;
    }

    // Generate Payroll
    @PostMapping
    public Payroll generatePayroll(
            @RequestBody PayrollRequest request,
            Authentication authentication) {

        Payroll payroll =
                payrollService.generatePayroll(request);

        activityLogService.logActivity(
                authentication.getName(),
                "GENERATE",
                "Generated payroll record ID: " + payroll.getId()
        );

        return payroll;
    }

    // Get All Payroll
    @GetMapping
    public List<Payroll> getAllPayroll() {
        return payrollService.getAllPayroll();
    }

    // Get Payroll By ID
    @GetMapping("/{id}")
    public Payroll getPayrollById(@PathVariable Long id) {
        return payrollService.getPayrollById(id);
    }

    // Get Payroll By Employee
    @GetMapping("/employee/{employeeId}")
    public List<Payroll> getPayrollByEmployee(
            @PathVariable Long employeeId) {

        return payrollService.getPayrollByEmployee(employeeId);
    }

    // Delete Payroll
    @DeleteMapping("/{id}")
    public String deletePayroll(
            @PathVariable Long id,
            Authentication authentication) {

        payrollService.deletePayroll(id);

        activityLogService.logActivity(
                authentication.getName(),
                "DELETE",
                "Deleted payroll record ID: " + id
        );

        return "Payroll deleted successfully";
    }
}
