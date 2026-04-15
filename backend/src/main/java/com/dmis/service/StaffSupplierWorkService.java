package com.dmis.service;

import com.dmis.entity.StaffSupplierWork;

import java.util.List;
import java.util.Map;

public interface StaffSupplierWorkService {
    List<StaffSupplierWork> findAll();
    StaffSupplierWork findById(Map<String, Integer> ids);
    List<StaffSupplierWork> findByCondition(Map<String, Object> condition);
    int save(StaffSupplierWork staffSupplierWork);
    int delete(Map<String, Integer> ids);
    int deleteByStaffId(Integer staffId);
}
