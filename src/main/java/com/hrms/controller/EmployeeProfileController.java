
package com.hrms.controller;
import com.hrms.dto.LeaveRequestDTO;
import com.hrms.entity.LeaveRequest;
import com.hrms.repository.LeaveRepository;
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
    private final LeaveRepository leaveRepository;
    private final EmployeeRepository employeeRepository;
    private final AttendanceRepository attendanceRepository;

    public EmployeeProfileController(
            EmployeeRepository employeeRepository,
            AttendanceRepository attendanceRepository,
            LeaveRepository leaveRepository) {

        this.employeeRepository = employeeRepository;
        this.attendanceRepository = attendanceRepository;
        this.leaveRepository = leaveRepository;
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

    // APPLY FOR LEAVE
    @PostMapping("/leaves")
    public ResponseEntity<?> applyMyLeave(
            @RequestBody LeaveRequestDTO request,
            Authentication authentication) {

        String email = authentication.getName();

        Employee employee = employeeRepository
                .findByEmail(email)
                .orElse(null);

        if (employee == null) {
            return ResponseEntity.notFound().build();
        }

        if (request.getLeaveType() == null
                || request.getLeaveType().isBlank()
                || request.getStartDate() == null
                || request.getEndDate() == null
                || request.getReason() == null
                || request.getReason().isBlank()) {

            return ResponseEntity.badRequest()
                    .body("All leave details are required.");
        }

        if (request.getEndDate().isBefore(request.getStartDate())) {
            return ResponseEntity.badRequest()
                    .body("End date cannot be before start date.");
        }

        LeaveRequest leave = new LeaveRequest();

        // Employee is identified from the logged-in account
        leave.setEmployee(employee);
        leave.setLeaveType(request.getLeaveType());
        leave.setStartDate(request.getStartDate());
        leave.setEndDate(request.getEndDate());
        leave.setReason(request.getReason());
        leave.setStatus("PENDING");

        LeaveRequest savedLeave = leaveRepository.save(leave);

        return ResponseEntity.ok(savedLeave);
    }


    // VIEW MY LEAVE REQUESTS
    @GetMapping("/leaves")
    public ResponseEntity<?> viewMyLeaves(
            Authentication authentication) {

        String email = authentication.getName();

        Employee employee = employeeRepository
                .findByEmail(email)
                .orElse(null);

        if (employee == null) {
            return ResponseEntity.notFound().build();
        }

        List<LeaveRequest> leaves =
                leaveRepository
                        .findByEmployee_IdOrderByStartDateDesc(
                                employee.getId()
                        );

        return ResponseEntity.ok(leaves);
    }

}
