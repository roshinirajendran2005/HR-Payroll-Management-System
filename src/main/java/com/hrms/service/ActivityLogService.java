
package com.hrms.service;

import com.hrms.entity.ActivityLog;
import com.hrms.repository.ActivityLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ActivityLogService {

    private final ActivityLogRepository activityLogRepository;

    public ActivityLogService(
            ActivityLogRepository activityLogRepository) {
        this.activityLogRepository = activityLogRepository;
    }

    public ActivityLog logActivity(
            String adminEmail,
            String action,
            String description) {

        ActivityLog log = new ActivityLog();

        log.setAdminEmail(adminEmail);
        log.setAction(action);
        log.setDescription(description);

        return activityLogRepository.save(log);
    }

    public List<ActivityLog> getAllActivities() {
        return activityLogRepository
                .findAllByOrderByCreatedAtDesc();
    }
}
