
package com.hrms.controller;

import com.hrms.dto.LeaveRequestDTO;
import com.hrms.entity.LeaveRequest;
import com.hrms.service.LeaveService;
import com.hrms.service.ActivityLogService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "*")
public class LeaveController {

    private final LeaveService leaveService;
    private final ActivityLogService activityLogService;

    public LeaveController(
            LeaveService leaveService,
            ActivityLogService activityLogService) {

        this.leaveService = leaveService;
        this.activityLogService = activityLogService;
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
            @RequestParam String status,
            Authentication authentication) {

        String updatedStatus = status.toUpperCase();

        LeaveRequest leave =
                leaveService.updateLeaveStatus(id, updatedStatus);

        activityLogService.logActivity(
                authentication.getName(),
                updatedStatus,
                updatedStatus + " leave request ID: " + id
        );

        return leave;
    }

    // Delete Leave
    @DeleteMapping("/{id}")
    public String deleteLeave(
            @PathVariable Long id,
            Authentication authentication) {

        leaveService.deleteLeave(id);

        activityLogService.logActivity(
                authentication.getName(),
                "DELETE",
                "Deleted leave request ID: " + id
        );

        return "Leave request deleted successfully";
    }
}
