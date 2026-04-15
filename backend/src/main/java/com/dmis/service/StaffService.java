package com.dmis.service;

import com.dmis.entity.Staff;

import java.util.List;
import java.util.Map;

public interface StaffService {
    List<Staff> findAll();
    Staff findById(Integer id);
    List<Staff> findByCondition(Map<String, Object> condition);
    int save(Staff staff);
    int update(Staff staff);
    int delete(Integer id);
}
