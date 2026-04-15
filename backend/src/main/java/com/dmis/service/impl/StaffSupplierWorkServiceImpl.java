package com.dmis.service.impl;

import com.dmis.entity.StaffSupplierWork;
import com.dmis.mapper.StaffSupplierWorkMapper;
import com.dmis.service.StaffSupplierWorkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class StaffSupplierWorkServiceImpl implements StaffSupplierWorkService {

    @Autowired
    private StaffSupplierWorkMapper staffSupplierWorkMapper;

    @Override
    public List<StaffSupplierWork> findAll() {
        return staffSupplierWorkMapper.selectAll();
    }

    @Override
    public StaffSupplierWork findById(Map<String, Integer> ids) {
        return staffSupplierWorkMapper.selectById(ids);
    }

    @Override
    public List<StaffSupplierWork> findByCondition(Map<String, Object> condition) {
        return staffSupplierWorkMapper.selectByCondition(condition);
    }

    @Override
    public int save(StaffSupplierWork staffSupplierWork) {
        return staffSupplierWorkMapper.insert(staffSupplierWork);
    }

    @Override
    public int delete(Map<String, Integer> ids) {
        return staffSupplierWorkMapper.delete(ids);
    }

    @Override
    public int deleteByStaffId(Integer staffId) {
        return staffSupplierWorkMapper.deleteByStaffId(staffId);
    }
}
