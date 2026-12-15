
package com.hrms.service;

import com.hrms.dto.LeaveRequestDTO;
import com.hrms.entity.Employee;
import com.hrms.entity.LeaveRequest;
import com.hrms.repository.EmployeeRepository;
import com.hrms.repository.LeaveRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveService {

    private final LeaveRepository leaveRepository;
    private final EmployeeRepository employeeRepository;

    public LeaveService(
            LeaveRepository leaveRepository,
            EmployeeRepository employeeRepository) {
        this.leaveRepository = leaveRepository;
        this.employeeRepository = employeeRepository;
    }

    public LeaveRequest applyLeave(LeaveRequestDTO request) {

        if (request.getEmployeeId() == null ||
                request.getLeaveType() == null ||
                request.getStartDate() == null ||
                request.getEndDate() == null ||
                request.getReason() == null ||
                request.getReason().isBlank()) {
            throw new RuntimeException("All leave details are required");
        }

        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new RuntimeException("End date cannot be before start date");
        }

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        LeaveRequest leave = new LeaveRequest();
        leave.setEmployee(employee);
        leave.setLeaveType(request.getLeaveType());
        leave.setStartDate(request.getStartDate());
        leave.setEndDate(request.getEndDate());
        leave.setReason(request.getReason());
        leave.setStatus("PENDING");

        return leaveRepository.save(leave);
    }

    public List<LeaveRequest> getAllLeaves() {
        return leaveRepository.findAll();
    }

    public LeaveRequest getLeaveById(Long id) {
        return leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave request not found"));
    }

    public LeaveRequest updateLeaveStatus(Long id, String status) {

        if (!List.of("APPROVED", "REJECTED").contains(status)) {
            throw new RuntimeException("Invalid leave status");
        }

        LeaveRequest leave = getLeaveById(id);
        leave.setStatus(status);

        return leaveRepository.save(leave);
    }

    public void deleteLeave(Long id) {
        LeaveRequest leave = getLeaveById(id);
        leaveRepository.delete(leave);
    }
}
