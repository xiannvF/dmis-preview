package com.dmis.entity;

import com.fasterxml.jackson.annotation.JsonFormat;

import java.util.Date;

public class Receivable {
    private Integer receivableId;
    private Integer donorId;
    private Double amountDue;
    @JsonFormat(pattern = "yyyy-MM-dd", timezone = "Asia/Shanghai")
    private Date dueDate;
    private String receivableType;

    public Integer getReceivableId() {
        return receivableId;
    }

    public void setReceivableId(Integer receivableId) {
        this.receivableId = receivableId;
    }

    public Integer getDonorId() {
        return donorId;
    }

    public void setDonorId(Integer donorId) {
        this.donorId = donorId;
    }

    public Double getAmountDue() {
        return amountDue;
    }

    public void setAmountDue(Double amountDue) {
        this.amountDue = amountDue;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getReceivableType() {
        return receivableType;
    }

    public void setReceivableType(String receivableType) {
        this.receivableType = receivableType;
    }
}
