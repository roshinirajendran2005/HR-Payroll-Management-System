
package com.hrms.repository;

import com.hrms.entity.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeaveRepository
        extends JpaRepository<LeaveRequest, Long> {

    // Find leave requests belonging to one employee
    List<LeaveRequest> findByEmployee_IdOrderByStartDateDesc(
            Long employeeId
    );
}
