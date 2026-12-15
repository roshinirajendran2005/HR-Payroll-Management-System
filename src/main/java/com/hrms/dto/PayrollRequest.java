
package com.hrms.dto;

public class PayrollRequest {

    private Long employeeId;
    private Integer payrollMonth;
    private Integer payrollYear;

    public PayrollRequest() {}

    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }

    public Integer getPayrollMonth() { return payrollMonth; }
    public void setPayrollMonth(Integer payrollMonth) { this.payrollMonth = payrollMonth; }

    public Integer getPayrollYear() { return payrollYear; }
    public void setPayrollYear(Integer payrollYear) { this.payrollYear = payrollYear; }
}
