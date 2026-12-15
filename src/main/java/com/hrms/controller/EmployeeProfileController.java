
package com.hrms.controller;

import com.hrms.entity.Employee;
import com.hrms.entity.Attendance;
import com.hrms.repository.EmployeeRepository;
import com.hrms.repository.AttendanceRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employee")
public class EmployeeProfileController {

    private final EmployeeRepository employeeRepository;
    private final AttendanceRepository attendanceRepository;

    public EmployeeProfileController(
            EmployeeRepository employeeRepository,
            AttendanceRepository attendanceRepository) {

        this.employeeRepository = employeeRepository;
        this.attendanceRepository = attendanceRepository;
    }

    // VIEW EMPLOYEE PROFILE
    @GetMapping("/profile")
    public ResponseEntity<?> viewProfile(
            Authentication authentication) {

        String email = authentication.getName();

        Employee employee = employeeRepository
                .findByEmail(email)
                .orElse(null);

        if (employee == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(employee);
    }


    // UPDATE EMPLOYEE PROFILE
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            @RequestBody Map<String, String> request,
            Authentication authentication) {

        String email = authentication.getName();

        Employee employee = employeeRepository
                .findByEmail(email)
                .orElse(null);

        if (employee == null) {
            return ResponseEntity.notFound().build();
        }

        String name = request.get("employeeName");
        String phone = request.get("phone");

        if (name == null || name.isBlank()
                || phone == null || phone.isBlank()) {

            return ResponseEntity.badRequest()
                    .body("Name and phone are required");
        }

        employee.setEmployeeName(name);
        employee.setPhone(phone);

        Employee updatedEmployee =
                employeeRepository.save(employee);

        return ResponseEntity.ok(updatedEmployee);
    }


    // VIEW OWN ATTENDANCE
    @GetMapping("/attendance")
    public ResponseEntity<?> viewMyAttendance(
            Authentication authentication) {

        String email = authentication.getName();

        Employee employee = employeeRepository
                .findByEmail(email)
                .orElse(null);

        if (employee == null) {
            return ResponseEntity.notFound().build();
        }

        List<Attendance> attendanceList =
                attendanceRepository
                        .findByEmployee_IdOrderByAttendanceDateDesc(
                                employee.getId()
                        );

        List<Map<String, Object>> result =
                attendanceList.stream()
                        .map(attendance -> Map.<String, Object>of(
                                "id", attendance.getId(),
                                "attendanceDate",
                                attendance.getAttendanceDate(),
                                "status", attendance.getStatus(),
                                "checkIn",
                                attendance.getCheckIn() == null
                                        ? ""
                                        : attendance.getCheckIn().toString(),
                                "checkOut",
                                attendance.getCheckOut() == null
                                        ? ""
                                        : attendance.getCheckOut().toString(),
                                "remarks",
                                attendance.getRemarks() == null
                                        ? ""
                                        : attendance.getRemarks()
                        ))
                        .toList();

        return ResponseEntity.ok(result);
    }
}
