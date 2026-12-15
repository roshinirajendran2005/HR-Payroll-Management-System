
package com.hrms.controller;

import com.hrms.dto.LeaveRequestDTO;
import com.hrms.entity.LeaveRequest;
import com.hrms.service.LeaveService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "*")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    // Apply Leave
    @PostMapping
    public LeaveRequest applyLeave(
            @RequestBody LeaveRequestDTO request) {
        return leaveService.applyLeave(request);
    }

    // View All Leave Requests
    @GetMapping
    public List<LeaveRequest> getAllLeaves() {
        return leaveService.getAllLeaves();
    }

    // View Leave By ID
    @GetMapping("/{id}")
    public LeaveRequest getLeaveById(@PathVariable Long id) {
        return leaveService.getLeaveById(id);
    }

    // Approve or Reject Leave
    @PutMapping("/{id}/status")
    public LeaveRequest updateLeaveStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return leaveService.updateLeaveStatus(id, status.toUpperCase());
    }

    // Delete Leave
    @DeleteMapping("/{id}")
    public String deleteLeave(@PathVariable Long id) {
        leaveService.deleteLeave(id);
        return "Leave request deleted successfully";
    }
}
