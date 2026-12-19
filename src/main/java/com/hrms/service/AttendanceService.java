
package com.hrms.service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.hrms.dto.AttendanceRequest;
import com.hrms.entity.Attendance;
import com.hrms.entity.Employee;
import com.hrms.repository.AttendanceRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            EmployeeRepository employeeRepository) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    public Attendance markAttendance(AttendanceRequest request) {

        if (request.getEmployeeId() == null ||
                request.getAttendanceDate() == null ||
                request.getStatus() == null) {
            throw new RuntimeException("Required fields are missing");
        }

        String status = request.getStatus().trim();

        if (!List.of("PRESENT", "ABSENT", "HALF DAY").contains(status)) {
            throw new RuntimeException("Invalid attendance status");
        }

        if (attendanceRepository.existsByEmployee_IdAndAttendanceDate(
                request.getEmployeeId(), request.getAttendanceDate())) {
            throw new RuntimeException(
                    "Attendance already exists for this employee and date");
        }

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        Attendance attendance = new Attendance();
        attendance.setEmployee(employee);
        attendance.setAttendanceDate(request.getAttendanceDate());
        attendance.setStatus(status);
        attendance.setCheckIn(request.getCheckIn());
        attendance.setCheckOut(request.getCheckOut());
        attendance.setRemarks(request.getRemarks());

        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    public Attendance getAttendanceById(Long id) {
        return attendanceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Attendance not found with ID: " + id
                ));
    }

    public Attendance updateAttendance(Long id, AttendanceRequest request) {

        Attendance attendance = getAttendanceById(id);

        if (request.getEmployeeId() == null ||
                request.getAttendanceDate() == null ||
                request.getStatus() == null) {
            throw new RuntimeException("Required fields are missing");
        }

        String status = request.getStatus().trim();

        if (!List.of("PRESENT", "ABSENT", "HALF DAY").contains(status)) {
            throw new RuntimeException("Invalid attendance status");
        }

        boolean duplicate =
                attendanceRepository.existsByEmployee_IdAndAttendanceDate(
                        request.getEmployeeId(), request.getAttendanceDate());

        if (duplicate &&
                (!attendance.getEmployee().getId().equals(request.getEmployeeId()) ||
                        !attendance.getAttendanceDate().equals(request.getAttendanceDate()))) {
            throw new RuntimeException(
                    "Attendance already exists for this employee and date");
        }

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        attendance.setEmployee(employee);
        attendance.setAttendanceDate(request.getAttendanceDate());
        attendance.setStatus(status);
        attendance.setCheckIn(request.getCheckIn());
        attendance.setCheckOut(request.getCheckOut());
        attendance.setRemarks(request.getRemarks());

        return attendanceRepository.save(attendance);
    }

    public void deleteAttendance(Long id) {
        Attendance attendance = getAttendanceById(id);
        attendanceRepository.delete(attendance);
    }
}
