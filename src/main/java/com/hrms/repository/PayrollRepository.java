
package com.hrms.repository;

import com.hrms.entity.Payroll;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {

    boolean existsByEmployee_IdAndPayrollMonthAndPayrollYear(
            Long employeeId, Integer payrollMonth, Integer payrollYear
    );

    List<Payroll> findByEmployee_Id(Long employeeId);
}
