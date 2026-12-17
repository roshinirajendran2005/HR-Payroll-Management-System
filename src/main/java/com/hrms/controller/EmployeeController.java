
package com.hrms.controller;

import com.hrms.entity.Employee;
import com.hrms.service.EmployeeService;
import com.hrms.service.ActivityLogService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    private final EmployeeService employeeService;
    private final ActivityLogService activityLogService;

    public EmployeeController(
            EmployeeService employeeService,
            ActivityLogService activityLogService) {

        this.employeeService = employeeService;
        this.activityLogService = activityLogService;
    }

    // Register employee
    @PostMapping
    public Employee addEmployee(
            @RequestBody Employee employee,
            Authentication authentication) {

        Employee savedEmployee =
                employeeService.addEmployee(employee);

        activityLogService.logActivity(
                authentication.getName(),
                "CREATE",
                "Added a new employee: " +
                        savedEmployee.getEmployeeName()
        );

        return savedEmployee;
    }

    // Get all employees
    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    // Get employee by ID
    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    // Delete employee
    @DeleteMapping("/{id}")
    public String deleteEmployee(
            @PathVariable Long id,
            Authentication authentication) {

        Employee employee =
                employeeService.getEmployeeById(id);

        employeeService.deleteEmployee(id);

        activityLogService.logActivity(
                authentication.getName(),
                "DELETE",
                "Deleted employee: " +
                        employee.getEmployeeName()
        );

        return "Employee deleted successfully";
    }

    // Update employee
    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable Long id,
            @RequestBody Employee updatedEmployee,
            Authentication authentication) {

        Employee employee =
                employeeService.updateEmployee(id, updatedEmployee);

        activityLogService.logActivity(
                authentication.getName(),
                "UPDATE",
                "Updated employee: " +
                        employee.getEmployeeName()
        );

        return employee;
    }
}
